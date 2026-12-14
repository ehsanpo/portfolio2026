export interface ParsedSkillDocument {
	body: string;
	html: string;
}

const HTML_ESCAPE_MAP: Record<string, string> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#39;",
};

function escapeHtml(value: string): string {
	return value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

export function stripFrontmatter(markdown: string): string {
	const normalized = markdown.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
	if (!normalized.startsWith("---\n")) return normalized.trim();
	const endIndex = normalized.indexOf("\n---\n", 4);
	if (endIndex === -1) return normalized.trim();
	return normalized.slice(endIndex + 5).trim();
}

function formatInline(raw: string): string {
	const codeTokens: string[] = [];
	const withPlaceholders = raw.replace(/`([^`]+)`/g, (_match, code: string) => {
		const index = codeTokens.length;
		codeTokens.push(
			`<code class="bg-muted border-border border px-1.5 py-0.5 font-mono text-[0.85em] [overflow-wrap:anywhere]">${escapeHtml(code)}</code>`,
		);
		return `\u0000CODE${index}\u0000`;
	});

	let escaped = escapeHtml(withPlaceholders);

	// Safe https/http links only
	escaped = escaped.replace(
		/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
		'<a href="$2" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-brand">$1</a>',
	);
	escaped = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
	escaped = escaped.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");

	return escaped.replace(/\u0000CODE(\d+)\u0000/g, (_match, idx: string) => {
		return codeTokens[Number(idx)] ?? "";
	});
}

function isTableSeparator(line: string): boolean {
	return /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(line.trim());
}

function splitTableRow(line: string): string[] {
	return line
		.trim()
		.replace(/^\|/, "")
		.replace(/\|$/, "")
		.split("|")
		.map((cell) => cell.trim());
}

export function renderSafeSkillMarkdown(markdown: string): ParsedSkillDocument {
	const body = stripFrontmatter(markdown);
	const lines = body.split("\n");
	const htmlParts: string[] = [];
	let index = 0;

	while (index < lines.length) {
		const line = lines[index] ?? "";
		const trimmed = line.trim();

		if (!trimmed) {
			index += 1;
			continue;
		}

		// Fenced code blocks
		if (trimmed.startsWith("```")) {
			const lang = trimmed.slice(3).trim().replace(/[^a-zA-Z0-9_-]/g, "");
			const codeLines: string[] = [];
			index += 1;
			while (index < lines.length && !(lines[index] ?? "").trim().startsWith("```")) {
				codeLines.push(lines[index] ?? "");
				index += 1;
			}
			index += 1;
			const langAttr = lang ? ` data-lang="${escapeHtml(lang)}"` : "";
			htmlParts.push(
				`<pre class="bg-muted border-border my-4 overflow-x-auto border-[1.5px] p-4 font-mono text-xs leading-relaxed"><code${langAttr}>${escapeHtml(codeLines.join("\n"))}</code></pre>`,
			);
			continue;
		}

		// Horizontal rule
		if (/^[-*_]{3,}$/.test(trimmed)) {
			htmlParts.push('<hr class="border-border my-6 border-t-[1.5px]" />');
			index += 1;
			continue;
		}

		// Headings (shift H1 -> H2 inside article so page keeps a single H1)
		const headingMatch = /^(#{1,6})\s+(.+)$/.exec(trimmed);
		if (headingMatch) {
			const rawLevel = headingMatch[1]?.length ?? 2;
			const level = Math.min(Math.max(rawLevel + 1, 2), 4);
			const headingText = formatInline(headingMatch[2] ?? "");
			const classes =
				level === 2
					? "mt-8 mb-3 text-2xl font-bold tracking-[-0.02em]"
					: level === 3
						? "mt-6 mb-2 text-lg font-bold tracking-[-0.01em]"
						: "mt-4 mb-2 text-base font-semibold";
			htmlParts.push(`<h${level} class="${classes}">${headingText}</h${level}>`);
			index += 1;
			continue;
		}

		// Blockquote
		if (trimmed.startsWith(">")) {
			const quoteLines: string[] = [];
			while (index < lines.length && (lines[index] ?? "").trim().startsWith(">")) {
				quoteLines.push((lines[index] ?? "").trim().replace(/^>\s?/, ""));
				index += 1;
			}
			htmlParts.push(
				`<blockquote class="border-brand bg-muted/40 my-4 border-l-4 py-2 pl-4 text-sm leading-relaxed">${formatInline(quoteLines.join(" "))}</blockquote>`,
			);
			continue;
		}

		// Markdown table
		const nextLine = lines[index + 1] ?? "";
		if (trimmed.includes("|") && isTableSeparator(nextLine)) {
			const headers = splitTableRow(trimmed);
			index += 2;
			const rows: string[][] = [];
			while (index < lines.length) {
				const rowLine = (lines[index] ?? "").trim();
				if (!rowLine || !rowLine.includes("|")) break;
				rows.push(splitTableRow(rowLine));
				index += 1;
			}
			const thead = headers
				.map(
					(cell) =>
						`<th class="border-border bg-muted border-b-[1.5px] px-3 py-2 text-left font-mono text-xs font-semibold uppercase">${formatInline(cell)}</th>`,
				)
				.join("");
			const tbody = rows
				.map(
					(cells) =>
						`<tr class="border-border border-b last:border-b-0">${cells
							.map((cell) => `<td class="px-3 py-2 align-top text-sm">${formatInline(cell)}</td>`)
							.join("")}</tr>`,
				)
				.join("");
			htmlParts.push(
				`<div class="border-border my-4 overflow-x-auto border-[1.5px]"><table class="w-full border-collapse text-left"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`,
			);
			continue;
		}

		// Unordered list
		if (/^[-*+]\s+/.test(trimmed)) {
			const items: string[] = [];
			while (index < lines.length) {
				const cur = (lines[index] ?? "").trim();
				if (/^[-*+]\s+/.test(cur)) {
					items.push(cur.replace(/^[-*+]\s+/, ""));
					index += 1;
				} else if (cur && /^\s{2,}/.test(lines[index] ?? "") && items.length > 0) {
					const lastIdx = items.length - 1;
					items[lastIdx] = `${items[lastIdx]} ${cur}`;
					index += 1;
				} else {
					break;
				}
			}
			htmlParts.push(
				`<ul class="my-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">${items
					.map((item) => `<li>${formatInline(item)}</li>`)
					.join("")}</ul>`,
			);
			continue;
		}

		// Ordered list
		if (/^\d+\.\s+/.test(trimmed)) {
			const items: string[] = [];
			while (index < lines.length) {
				const cur = (lines[index] ?? "").trim();
				if (/^\d+\.\s+/.test(cur)) {
					items.push(cur.replace(/^\d+\.\s+/, ""));
					index += 1;
				} else if (cur && /^\s{2,}/.test(lines[index] ?? "") && items.length > 0) {
					const lastIdx = items.length - 1;
					items[lastIdx] = `${items[lastIdx]} ${cur}`;
					index += 1;
				} else {
					break;
				}
			}
			htmlParts.push(
				`<ol class="my-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">${items
					.map((item) => `<li>${formatInline(item)}</li>`)
					.join("")}</ol>`,
			);
			continue;
		}

		// Paragraph
		const paraLines: string[] = [];
		while (index < lines.length) {
			const cur = (lines[index] ?? "").trim();
			if (
				!cur ||
				cur.startsWith("```") ||
				/^#{1,6}\s+/.test(cur) ||
				cur.startsWith(">") ||
				/^[-*+]\s+/.test(cur) ||
				/^\d+\.\s+/.test(cur) ||
				/^[-*_]{3,}$/.test(cur)
			) {
				break;
			}
			paraLines.push(cur);
			index += 1;
		}
		htmlParts.push(
			`<p class="my-3 max-w-prose text-sm leading-relaxed md:text-base">${formatInline(paraLines.join(" "))}</p>`,
		);
	}

	return {
		body,
		html: htmlParts.join("\n"),
	};
}

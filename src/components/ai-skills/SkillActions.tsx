import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

export const hubLink =
	"inline-flex min-h-11 items-center gap-2 font-mono text-xs font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export const hubActionButton =
	"inline-flex min-h-11 cursor-pointer items-center gap-2 border-[1.5px] border-current px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-mustard hover:text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export function hubPath(path: string) {
	return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`;
}

const SKILL_ID_MAP: Record<string, string> = {
	blogwriter: "blog-writer",
	blogWriter: "blog-writer",
	"blog-writer": "blog-writer",
	"book-summery": "book-summary",
	"book-summary": "book-summary",
	"cover-letter-job-specific-generator": "cover-letter-generator",
	"cover-letter-generator": "cover-letter-generator",
	portfoliowriter: "portfolio-writer",
	"portfolio-writer": "portfolio-writer",
	productluncher: "product-launcher",
	"product-launcher": "product-launcher",
	productwriter: "product-writer",
	"product-writer": "product-writer",
	"resume-review--rewrite-agent": "resume-review-agent",
	"resume-review-agent": "resume-review-agent",
};

export function normalizeSkillId(slugOrName: string): string {
	const clean = slugOrName.replace(/\.md$/, "");
	if (SKILL_ID_MAP[clean]) {
		return SKILL_ID_MAP[clean];
	}
	return clean
		.replace(/([a-z])([A-Z])/g, "$1-$2")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

export function CopyInstallCommand({
	command,
	label = "Copy install",
	showCommand = false,
}: {
	command: string;
	label?: string;
	showCommand?: boolean;
}) {
	const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

	async function copyCommand() {
		try {
			await navigator.clipboard.writeText(command);
			setStatus("copied");
		} catch {
			setStatus("failed");
		}
	}

	return (
		<div className="min-w-0">
			{showCommand || status === "failed" ? (
				<code className="border-border bg-muted/60 mb-3 block border px-3 py-2 font-mono text-xs [overflow-wrap:anywhere] select-all">
					{command}
				</code>
			) : null}
			<div className="flex flex-wrap items-center gap-2">
				<button
					type="button"
					className={hubActionButton}
					onClick={copyCommand}
				>
					{status === "copied" ? (
						<Check className="size-3.5 shrink-0" aria-hidden="true" />
					) : (
						<Copy className="size-3.5 shrink-0" aria-hidden="true" />
					)}
					<span>{status === "copied" ? "Copied" : label}</span>
				</button>
				<span role="status" className="font-mono text-xs">
					{status === "failed" ? "Clipboard unavailable. Select command above." : ""}
				</span>
			</div>
		</div>
	);
}

export function SkillActions({
	slug,
	title,
	downloadPath,
	repo,
	showCommand = false,
}: {
	slug: string;
	title: string;
	downloadPath: string;
	repo: string;
	showCommand?: boolean;
}) {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<CopyInstallCommand
				command={`npx skills add ${repo} --skill ${slug}`}
				showCommand={showCommand}
			/>
			<a
				className={hubActionButton}
				href={hubPath(downloadPath)}
				download={`${slug}.md`}
				aria-label={`Download ${title} Markdown`}
			>
				<Download className="size-3.5 shrink-0" aria-hidden="true" />
				<span>.md</span>
			</a>
		</div>
	);
}

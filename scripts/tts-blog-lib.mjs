import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const REPO_ROOT = fileURLToPath(new URL('../', import.meta.url));
export const BLOG_DIR = path.join(REPO_ROOT, 'src', 'content', 'blog');
export const AUDIO_DIR = path.join(REPO_ROOT, 'public', 'audio', 'blog');
export const MANIFEST_PATH = path.join(REPO_ROOT, 'src', 'data', 'blog-audio.json');
export const WORKER_SCRIPT_PATH = path.join(REPO_ROOT, 'scripts', 'tts-pocket-worker.py');
export const DEFAULT_VOICE_PATH = 'C:\\Users\\ep\\dev\\Voices\\natural.safetensors';

export const MAX_CHUNK_CHARS = 450;
export const CHUNK_SILENCE_MS = 350;
export const SECTION_SILENCE_MS = 700;

const SAFE_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMOJI_AND_SYMBOL_RE =
	/\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}\u{25A0}-\u{25FF}\u{2190}-\u{21FF}\u{FE00}-\u{FE0F}\u{200D}\u{20E3}\u{E0020}-\u{E007F}\u2122\u00AE\u00A9]/gu;
const STRICT_EMOJI_CHECK_RE =
	/\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/gu;

const ABBREVIATIONS = new Set([
	'mr', 'mrs', 'ms', 'dr', 'prof', 'sr', 'jr', 'st', 'vs', 'etc', 'eg', 'ie', 'fig', 'no', 'vol',
]);

export function resolveVoicePath(cliVoice) {
	return cliVoice || process.env.BLOG_TTS_VOICE || DEFAULT_VOICE_PATH;
}

export function assertVoiceExists(voicePath) {
	if (!voicePath || typeof voicePath !== 'string') {
		throw new Error('Voice path is required. Pass --voice <path> or set BLOG_TTS_VOICE.');
	}
	if (!fs.existsSync(voicePath) || !fs.statSync(voicePath).isFile()) {
		throw new Error(`Voice file not found: ${voicePath}`);
	}
	return voicePath;
}

export function isValidSlug(slug) {
	return typeof slug === 'string' && SAFE_SLUG_RE.test(slug);
}

export function resolveBlogPostPath(slug) {
	if (!isValidSlug(slug)) {
		throw new Error(`Invalid blog slug "${slug}". Expected lowercase hyphenated slug.`);
	}
	const dir = path.join(BLOG_DIR, slug);
	for (const ext of ['index.md', 'index.mdx']) {
		const candidate = path.join(dir, ext);
		if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
			return candidate;
		}
	}
	throw new Error(`Blog post not found for slug "${slug}" in ${dir} (expected index.md or index.mdx).`);
}

export function listBlogSlugs() {
	if (!fs.existsSync(BLOG_DIR)) return [];
	const entries = fs.readdirSync(BLOG_DIR, { withFileTypes: true });
	const slugs = [];
	for (const entry of entries) {
		if (!entry.isDirectory() || !isValidSlug(entry.name)) continue;
		const md = path.join(BLOG_DIR, entry.name, 'index.md');
		const mdx = path.join(BLOG_DIR, entry.name, 'index.mdx');
		if (fs.existsSync(md) || fs.existsSync(mdx)) {
			slugs.push(entry.name);
		}
	}
	return slugs.sort();
}

function unquoteYamlScalar(raw) {
	const trimmed = raw.trim();
	if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
		return trimmed
			.slice(1, -1)
			.replace(/\\"/g, '"')
			.replace(/\\n/g, ' ')
			.replace(/\\\\/g, '\\');
	}
	if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
		return trimmed.slice(1, -1).replace(/''/g, "'");
	}
	return trimmed;
}

export function parseFrontmatter(raw) {
	const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
	const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
	if (!match) {
		return { title: '', description: '', body: normalized };
	}

	const [, yamlBlock, body] = match;
	const fields = {};
	const lines = yamlBlock.split('\n');
	for (let i = 0; i < lines.length; i++) {
		const keyMatch = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
		if (!keyMatch) continue;
		const [, key, rest] = keyMatch;
		if (rest === '>' || rest === '|') {
			const blockLines = [];
			while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) {
				i += 1;
				blockLines.push(lines[i].trim());
			}
			fields[key] = blockLines.join(' ').trim();
		} else {
			fields[key] = unquoteYamlScalar(rest);
		}
	}

	return {
		title: fields.title || '',
		description: fields.description || '',
		body,
	};
}

export function stripEmojisAndSymbols(text) {
	return text
		.replace(/([0-9#*])\uFE0F?\u20E3/g, '$1')
		.replace(/\s*[→➡]\s*/g, ' to ')
		.replace(/\s*≠\s*/g, ' is not equal to ')
		.replace(/(\d)\s*°/g, '$1 degrees')
		.replace(/[‘’]/g, "'")
		.replace(/[“”]/g, '"')
		.replace(/…/g, '...')
		.replace(/\s*[—–]\s*/g, ', ')
		.replace(EMOJI_AND_SYMBOL_RE, ' ');
}

export function hasRemainingEmojis(text) {
	STRICT_EMOJI_CHECK_RE.lastIndex = 0;
	return STRICT_EMOJI_CHECK_RE.test(text);
}

const HTML_TAG_ATTRS = '(?:\\s+(?:"[^"]*"|\'[^\']*\'|[^>"\'])*)?';
const NON_PROSE_HTML_BLOCK_RE = new RegExp(
	`<(script|style|pre|code|svg|iframe|video|audio|noscript|template)\\b${HTML_TAG_ATTRS}>[\\s\\S]*?<\\/\\1\\s*>`,
	'gi',
);
const NON_PROSE_SELF_CLOSING_RE = new RegExp(
	`<(?:script|style|pre|code|svg|iframe|video|audio|noscript|template)\\b${HTML_TAG_ATTRS}\\/>`,
	'gi',
);
const HTML_HEADING_RE = new RegExp(
	`<h([1-6])\\b${HTML_TAG_ATTRS}>([\\s\\S]*?)<\\/h\\1\\s*>`,
	'gi',
);
const HTML_BLOCK_BREAK_TAGS = new Set([
	'p', 'div', 'section', 'article', 'header', 'footer', 'main', 'aside', 'nav',
	'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'blockquote', 'hr',
	'figure', 'figcaption', 'table', 'thead', 'tbody', 'tr',
]);
const HTML_LINE_BREAK_TAGS = new Set(['br', 'li', 'dt', 'dd']);
const HTML_TAG_OR_INLINE_CODE_RE = new RegExp(
	`(<(\\/?)([a-zA-Z][a-zA-Z0-9:-]*)${HTML_TAG_ATTRS}\\s*\\/?>)|\`([^\`\\n]*)\``,
	'g',
);
const ESCAPED_HTML_TAG_RE = /&lt;\s*\/?[a-zA-Z][^&]*?&gt;/gi;

function decodeHtmlEntities(text) {
	return text
		.replace(ESCAPED_HTML_TAG_RE, ' ')
		.replace(/&amp;/gi, ' and ')
		.replace(/&nbsp;/gi, ' ')
		.replace(/&quot;/gi, '"')
		.replace(/&#39;|&apos;/gi, "'")
		.replace(/&mdash;|&ndash;/gi, ', ')
		.replace(/&hellip;/gi, '...')
		.replace(/&lt;/gi, ' ')
		.replace(/&gt;/gi, ' ')
		.replace(/&#(\d+);/g, (_, code) => {
			const cp = Number(code);
			if (cp === 60 || cp === 62 || !Number.isFinite(cp) || cp < 0 || cp > 0x10ffff) return ' ';
			return String.fromCodePoint(cp);
		})
		.replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
			const cp = parseInt(hex, 16);
			if (cp === 60 || cp === 62 || !Number.isFinite(cp) || cp < 0 || cp > 0x10ffff) return ' ';
			return String.fromCodePoint(cp);
		});
}

function cleanInlineCode(rawCode) {
	const code = rawCode.trim();
	if (!code) return ' ';
	if (
		/<\/?[a-zA-Z]|\/>|\{|\}|=>|===|!==|&&|\|\||;|\\n|\b(?:className|href|src|style|onClick|onChange|onInput|xmlns|viewBox)=/i.test(
			code,
		) ||
		/(?:^|\s)[a-zA-Z_$][\w$[\],\s]*=\s*\S/.test(code) ||
		(code.length > 40 && /[()[\]{}<>=;:/\\$@#*]/.test(code))
	) {
		return ' ';
	}
	return code;
}

function isCodeLikeTableRow(line) {
	if (!/^\s*\|.*\|\s*$/.test(line)) return false;
	const withoutTags = line.replace(/<[^>]+>/g, ' ');
	return /\{|\}|;|=>|===|!==|\b(?:let|const|var|function|return|interface|type)\s+[a-zA-Z_$]|\b[a-zA-Z_$][\w$]*\s*=\s*[^=]/.test(
		withoutTags,
	);
}

function stripNonProseHtmlAndTags(text) {
	let out = text
		.replace(/\r\n?/g, '\n')
		.split('\n')
		.filter((line) => !isCodeLikeTableRow(line))
		.join('\n');
	out = out.replace(/<!--[\s\S]*?-->/g, '\n');
	out = out.replace(NON_PROSE_HTML_BLOCK_RE, '\n');
	out = out.replace(NON_PROSE_SELF_CLOSING_RE, '\n');
	out = out.replace(HTML_HEADING_RE, (_, level, inner) => `\n\n${'#'.repeat(Number(level))} ${inner.trim()}\n\n`);
	// Single pass keeps quote-aware HTML tags intact (even with backticks in attributes) while evaluating inline code intact.
	out = out.replace(HTML_TAG_OR_INLINE_CODE_RE, (match, htmlTag, _slash, tagName, inlineCode) => {
		if (htmlTag) {
			const lower = tagName.toLowerCase();
			if (HTML_BLOCK_BREAK_TAGS.has(lower)) return '\n\n';
			if (HTML_LINE_BREAK_TAGS.has(lower)) return '\n';
			return ' ';
		}
		return cleanInlineCode(inlineCode ?? '');
	});
	return out;
}

function stripIndentedCodeBlocks(text) {
	const lines = text.split('\n');
	const out = [];
	let prevBlank = true;
	let inIndentedBlock = false;

	for (const line of lines) {
		const isBlank = line.trim().length === 0;
		const isIndented = /^(?: {4}|\t)\S/.test(line);
		const trimmed = line.trim();
		const isListItem = /^(?:[-*+]\s+|\d+[.)]\s+)/.test(trimmed);
		const isHtmlLine = trimmed.startsWith('<');

		if (inIndentedBlock) {
			if (isBlank) {
				out.push('');
				prevBlank = true;
				continue;
			}
			if (isIndented && !isListItem && !isHtmlLine) {
				continue;
			}
			inIndentedBlock = false;
		}

		if (prevBlank && isIndented && !isListItem && !isHtmlLine) {
			inIndentedBlock = true;
			continue;
		}

		out.push(line);
		prevBlank = isBlank;
	}
	return out.join('\n');
}

function cleanInlineMarkdown(text) {
	let out = text.replace(/\r\n?/g, '\n');
	out = out.replace(/<!--[\s\S]*?-->/g, ' ');
	out = out.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
	out = out.replace(/!\[[^\]]*\]\[[^\]]*\]/g, ' ');
	out = out.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
	out = out.replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1');
	out = out.replace(NON_PROSE_HTML_BLOCK_RE, ' ');
	out = out.replace(NON_PROSE_SELF_CLOSING_RE, ' ');
	out = out.replace(HTML_TAG_OR_INLINE_CODE_RE, (match, htmlTag, _slash, _tagName, inlineCode) => {
		if (htmlTag) return ' ';
		return cleanInlineCode(inlineCode ?? '');
	});
	out = out.replace(/\bhttps?:\/\/[^\s)>"']+/gi, ' ');
	out = out.replace(/\bwww\.[^\s)>"']+/gi, ' ');
	out = decodeHtmlEntities(out);
	out = out.replace(/(\*{1,3}|~~)(?=\S)([\s\S]*?\S)\1/g, '$2');
	out = out.replace(/(^|[^\w])(__|_)(?=\S)([\s\S]*?\S)\2(?=[^\w]|$)/g, '$1$3');
	out = out.replace(/\\([\\`*_{}[\]()#+\-.!])/g, '$1');
	out = stripEmojisAndSymbols(out);
	return out;
}

function normalizeSpokenPunctuation(text) {
	let out = text
		.replace(/\s+/g, ' ')
		.replace(/\s+([,.;:!?])/g, '$1')
		.replace(/([,;:]){2,}/g, '$1')
		.replace(/\.\s*,/g, '.')
		.replace(/,\s*\./g, '.')
		.replace(/\(\s*\)/g, '')
		.replace(/\[\s*\]/g, '')
		.replace(/^[,;:\s]+/, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (out && !/[.!?]$/.test(out)) {
		out = out.replace(/[,;:\s]+$/, '');
		if (out) out += '.';
	}
	return out;
}

export function cleanMarkdownToSegments(rawMarkdown) {
	const { title, description, body } = parseFrontmatter(rawMarkdown);
	const segments = [];

	const cleanedTitle = normalizeSpokenPunctuation(cleanInlineMarkdown(title));
	const cleanedDescription = normalizeSpokenPunctuation(cleanInlineMarkdown(description));
	if (cleanedTitle && cleanedDescription) {
		segments.push({ kind: 'intro', text: `${cleanedTitle} ${cleanedDescription}` });
	} else if (cleanedTitle) {
		segments.push({ kind: 'intro', text: cleanedTitle });
	} else if (cleanedDescription) {
		segments.push({ kind: 'intro', text: cleanedDescription });
	}

	const withoutFences = body
		.replace(/\r\n?/g, '\n')
		.replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, '\n')
		.replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*$/gm, '\n');

	const withoutHtmlAndIndentedCode = stripIndentedCodeBlocks(stripNonProseHtmlAndTags(withoutFences));
	const lines = withoutHtmlAndIndentedCode.split('\n');
	let paragraphLines = [];

	const flushParagraph = () => {
		if (paragraphLines.length === 0) return;
		const joined = paragraphLines.join(' ');
		paragraphLines = [];
		const cleaned = normalizeSpokenPunctuation(cleanInlineMarkdown(joined));
		if (cleaned) {
			segments.push({ kind: 'body', text: cleaned });
		}
	};

	for (const rawLine of lines) {
		const trimmed = rawLine.trim();

		if (!trimmed) {
			flushParagraph();
			continue;
		}
		// Skip MDX module statements, reference definitions, horizontal rules, and table dividers.
		if (/^(?:import|export)\s+/.test(trimmed)) continue;
		if (/^\[[^\]]+\]:\s*\S+/.test(trimmed)) continue;
		if (/^(?:[-*_]\s*){3,}$/.test(trimmed)) {
			flushParagraph();
			continue;
		}
		if (/^\|?[\s:-]+\|[\s|:-]*$/.test(trimmed)) continue;

		const headingMatch = trimmed.match(/^#{1,6}\s+(.+?)\s*#*$/);
		if (headingMatch) {
			flushParagraph();
			const cleanedHeading = normalizeSpokenPunctuation(cleanInlineMarkdown(headingMatch[1]));
			if (cleanedHeading) {
				segments.push({ kind: 'heading', text: cleanedHeading });
			}
			continue;
		}

		let line = trimmed;
		line = line.replace(/^(?:>\s*)+/, '');
		line = line.replace(/^(?:[-*+]\s+(?:\[[ xX]\]\s+)?|\d+[.)]\s+)/, '');

		if (line.includes('|')) {
			const cells = line
				.split('|')
				.map((cell) => cell.trim())
				.filter(Boolean);
			if (cells.length > 0) {
				line = cells.join(', ');
			}
		}

		if (line.trim()) {
			paragraphLines.push(line.trim());
		}
	}
	flushParagraph();

	return segments;
}

export function markdownToSpokenText(rawMarkdown) {
	return cleanMarkdownToSegments(rawMarkdown)
		.map((seg) => seg.text)
		.join('\n\n');
}

function splitLongSentence(sentence, maxChars) {
	if (sentence.length <= maxChars) return [sentence];
	const parts = [];
	let remaining = sentence.trim();

	while (remaining.length > maxChars) {
		const window = remaining.slice(0, maxChars + 1);
		let splitAt = -1;
		for (const sep of ['; ', ': ', ', ', ' - ']) {
			const idx = window.lastIndexOf(sep);
			if (idx >= Math.floor(maxChars * 0.45)) {
				splitAt = idx + sep.length;
				break;
			}
		}
		if (splitAt === -1) {
			const spaceIdx = window.lastIndexOf(' ');
			splitAt = spaceIdx > 0 ? spaceIdx + 1 : maxChars;
		}
		const head = remaining.slice(0, splitAt).trim();
		if (head) parts.push(head);
		remaining = remaining.slice(splitAt).trim();
	}

	if (remaining) parts.push(remaining);
	return parts;
}

export function splitIntoSentences(text) {
	const sentences = [];
	let current = '';
	const tokens = text.split(/(\s+)/);

	for (const token of tokens) {
		current += token;
		if (/^\s+$/.test(token)) continue;
		if (!/[.!?]["')\]]*$/.test(token)) continue;

		const wordBeforeDot = token.replace(/["')\]]+$/, '').replace(/\.+$/, '').toLowerCase();
		if (token.endsWith('.') && ABBREVIATIONS.has(wordBeforeDot)) continue;
		if (/^\d+\.\d+\.?$/.test(token)) continue;

		const trimmed = current.trim();
		if (trimmed) sentences.push(trimmed);
		current = '';
	}

	const leftover = current.trim();
	if (leftover) sentences.push(leftover);
	return sentences;
}

export function chunkSegments(segments, maxChars = MAX_CHUNK_CHARS) {
	const chunks = [];

	for (const segment of segments) {
		const sentences = splitIntoSentences(segment.text);
		const segChunks = [];
		let buffer = '';

		for (const sentence of sentences) {
			const pieces = splitLongSentence(sentence, maxChars);
			for (const piece of pieces) {
				if (!buffer) {
					buffer = piece;
				} else if (buffer.length + 1 + piece.length <= maxChars) {
					buffer = `${buffer} ${piece}`;
				} else {
					segChunks.push(buffer);
					buffer = piece;
				}
			}
		}
		if (buffer) segChunks.push(buffer);

		for (let i = 0; i < segChunks.length; i++) {
			const isSegmentEnd = i === segChunks.length - 1;
			const pauseAfterMs =
				isSegmentEnd && (segment.kind === 'intro' || segment.kind === 'heading')
					? SECTION_SILENCE_MS
					: CHUNK_SILENCE_MS;
			chunks.push({
				text: segChunks[i],
				kind: segment.kind,
				pauseAfterMs,
			});
		}
	}

	if (chunks.length > 0) {
		chunks[chunks.length - 1].pauseAfterMs = 0;
	}
	return chunks;
}

export function parseWavBuffer(buffer) {
	if (!Buffer.isBuffer(buffer) || buffer.length < 44) {
		throw new Error('Invalid WAV buffer: shorter than 44 bytes.');
	}
	if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WAVE') {
		throw new Error('Invalid WAV header: expected RIFF/WAVE.');
	}

	let fmt = null;
	let pcmData = null;
	let offset = 12;

	while (offset + 8 <= buffer.length) {
		const chunkId = buffer.toString('ascii', offset, offset + 4);
		const chunkSize = buffer.readUInt32LE(offset + 4);
		const chunkStart = offset + 8;
		const chunkEnd = chunkStart + chunkSize;

		if (chunkEnd > buffer.length) {
			throw new Error(`Truncated WAV chunk "${chunkId}" at offset ${offset}.`);
		}

		if (chunkId === 'fmt ') {
			if (chunkSize < 16) {
				throw new Error(`Invalid WAV fmt chunk size: ${chunkSize}.`);
			}
			fmt = {
				audioFormat: buffer.readUInt16LE(chunkStart),
				numChannels: buffer.readUInt16LE(chunkStart + 2),
				sampleRate: buffer.readUInt32LE(chunkStart + 4),
				byteRate: buffer.readUInt32LE(chunkStart + 8),
				blockAlign: buffer.readUInt16LE(chunkStart + 12),
				bitsPerSample: buffer.readUInt16LE(chunkStart + 14),
			};
		} else if (chunkId === 'data') {
			pcmData = buffer.subarray(chunkStart, chunkEnd);
		}

		// RIFF chunks are word-aligned with a trailing pad byte when chunkSize is odd.
		offset = chunkEnd + (chunkSize % 2);
	}

	if (!fmt) throw new Error('WAV buffer missing fmt chunk.');
	if (!pcmData) throw new Error('WAV buffer missing data chunk.');
	if (fmt.byteRate <= 0 || fmt.blockAlign <= 0) {
		throw new Error('WAV fmt chunk has invalid byteRate or blockAlign.');
	}

	return { ...fmt, pcmData };
}

export function buildWavBuffer(fmt, pcmData) {
	const header = Buffer.alloc(44);
	const dataSize = pcmData.length;
	header.write('RIFF', 0, 'ascii');
	header.writeUInt32LE(36 + dataSize, 4);
	header.write('WAVE', 8, 'ascii');
	header.write('fmt ', 12, 'ascii');
	header.writeUInt32LE(16, 16);
	header.writeUInt16LE(fmt.audioFormat, 20);
	header.writeUInt16LE(fmt.numChannels, 22);
	header.writeUInt32LE(fmt.sampleRate, 24);
	header.writeUInt32LE(fmt.byteRate, 28);
	header.writeUInt16LE(fmt.blockAlign, 32);
	header.writeUInt16LE(fmt.bitsPerSample, 34);
	header.write('data', 36, 'ascii');
	header.writeUInt32LE(dataSize, 40);
	return Buffer.concat([header, pcmData]);
}

function createSilenceBuffer(fmt, durationMs) {
	if (!durationMs || durationMs <= 0) return Buffer.alloc(0);
	const frameCount = Math.round((fmt.sampleRate * durationMs) / 1000);
	const byteLength = frameCount * fmt.blockAlign;
	const buf = Buffer.alloc(byteLength);
	if (fmt.bitsPerSample === 8) {
		buf.fill(0x80);
	}
	return buf;
}

export function stitchWavBuffers(items) {
	if (!Array.isArray(items) || items.length === 0) {
		throw new Error('Cannot stitch empty WAV chunk list.');
	}

	let baseFmt = null;
	const parts = [];
	let totalPcmBytes = 0;

	for (let i = 0; i < items.length; i++) {
		const { buffer, pauseAfterMs = 0 } = items[i];
		const parsed = parseWavBuffer(buffer);
		if (!baseFmt) {
			baseFmt = {
				audioFormat: parsed.audioFormat,
				numChannels: parsed.numChannels,
				sampleRate: parsed.sampleRate,
				byteRate: parsed.byteRate,
				blockAlign: parsed.blockAlign,
				bitsPerSample: parsed.bitsPerSample,
			};
		} else if (
			parsed.audioFormat !== baseFmt.audioFormat ||
			parsed.numChannels !== baseFmt.numChannels ||
			parsed.sampleRate !== baseFmt.sampleRate ||
			parsed.bitsPerSample !== baseFmt.bitsPerSample ||
			parsed.blockAlign !== baseFmt.blockAlign
		) {
			throw new Error(`WAV format mismatch at chunk ${i}.`);
		}

		parts.push(parsed.pcmData);
		totalPcmBytes += parsed.pcmData.length;

		if (i < items.length - 1 && pauseAfterMs > 0) {
			const silence = createSilenceBuffer(baseFmt, pauseAfterMs);
			parts.push(silence);
			totalPcmBytes += silence.length;
		}
	}

	const combinedPcm = Buffer.concat(parts, totalPcmBytes);
	const wavBuffer = buildWavBuffer(baseFmt, combinedPcm);
	const durationSeconds = Number((totalPcmBytes / baseFmt.byteRate).toFixed(2));
	return { wavBuffer, durationSeconds, format: baseFmt };
}

export function hasFfmpeg() {
	const result = spawnSync('ffmpeg', ['-version'], {
		stdio: 'ignore',
		timeout: 5000,
	});
	return !result.error && result.status === 0;
}

export function resolveCpuConfig({ workers = null, threads = null } = {}) {
	const cpuCount = Math.max(1, os.cpus()?.length || 4);

	if (workers !== null && (!Number.isInteger(workers) || workers < 1)) {
		throw new Error(`Invalid --workers value "${workers}". Expected a positive integer.`);
	}
	if (threads !== null && (!Number.isInteger(threads) || threads < 1)) {
		throw new Error(`Invalid --threads value "${threads}". Expected a positive integer.`);
	}

	if (workers !== null && threads !== null) {
		return { workers, threads, cpuCount };
	}
	if (workers !== null) {
		return { workers, threads: Math.max(1, Math.floor(cpuCount / workers)), cpuCount };
	}
	if (threads !== null) {
		return {
			workers: Math.max(1, Math.min(4, Math.floor(cpuCount / threads))),
			threads,
			cpuCount,
		};
	}

	// Default on 4-core CPUs: 2 workers x 2 threads (benchmarked fastest steady-state without RAM bloat).
	if (cpuCount <= 2) {
		return { workers: 1, threads: cpuCount, cpuCount };
	}
	const defaultThreads = 2;
	const defaultWorkers = Math.max(1, Math.min(4, Math.floor(cpuCount / defaultThreads)));
	return { workers: defaultWorkers, threads: defaultThreads, cpuCount };
}

export async function createPocketTtsWorker({
	voicePath,
	workers = null,
	threads = null,
	steps = null,
	quantize = false,
	startupTimeoutMs = 180000,
}) {
	assertVoiceExists(voicePath);
	if (!fs.existsSync(WORKER_SCRIPT_PATH)) {
		throw new Error(`Pocket TTS worker script not found: ${WORKER_SCRIPT_PATH}`);
	}

	const cpu = resolveCpuConfig({ workers, threads });
	if (steps !== null && (!Number.isInteger(steps) || steps < 1)) {
		throw new Error(`Invalid --steps value "${steps}". Expected a positive integer.`);
	}

	const args = [
		'--from',
		'pocket-tts',
		'--with',
		'tokenizers<1',
		'python',
		WORKER_SCRIPT_PATH,
		'--voice',
		voicePath,
		'--workers',
		String(cpu.workers),
		'--threads',
		String(cpu.threads),
	];
	if (steps !== null) {
		args.push('--steps', String(steps));
	}
	if (quantize) {
		args.push('--quantize');
	}

	const child = spawn('uvx', args, {
		stdio: ['pipe', 'pipe', 'pipe'],
		windowsHide: true,
	});

	let stdoutBuf = '';
	let stderrBuf = '';
	let closed = false;
	let nextReqId = 1;
	let activeRequest = null;

	const rejectActive = (err) => {
		if (!activeRequest) return;
		const req = activeRequest;
		activeRequest = null;
		if (req.timer) clearTimeout(req.timer);
		req.reject(err);
	};

	const readyPromise = new Promise((resolve, reject) => {
		const timer = setTimeout(() => {
			child.kill();
			reject(
				new Error(
					`Pocket TTS worker timed out during startup after ${Math.round(startupTimeoutMs / 1000)}s.`,
				),
			);
		}, startupTimeoutMs);

		let settled = false;
		const settleResolve = (info) => {
			if (settled) return;
			settled = true;
			clearTimeout(timer);
			resolve(info);
		};
		const settleReject = (err) => {
			if (settled) return;
			settled = true;
			clearTimeout(timer);
			reject(err);
		};

		const handleMessage = (msg) => {
			if (msg.type === 'ready') {
				settleResolve(msg);
				return;
			}
			if (msg.type === 'error') {
				const err = new Error(msg.error || 'Pocket TTS worker error.');
				settleReject(err);
				rejectActive(err);
				return;
			}
			if (msg.type === 'progress') {
				if (activeRequest && msg.id === activeRequest.id && activeRequest.onProgress) {
					activeRequest.onProgress(msg.completed, msg.total, msg.chunkIndex);
				}
				return;
			}
			if (msg.type === 'result') {
				if (!activeRequest || msg.id !== activeRequest.id) return;
				const req = activeRequest;
				activeRequest = null;
				if (req.timer) clearTimeout(req.timer);
				if (msg.ok) {
					req.resolve(msg);
				} else {
					req.reject(new Error(msg.error || 'Pocket TTS synthesis failed.'));
				}
			}
		};

		child.stdout.setEncoding('utf8');
		child.stdout.on('data', (chunk) => {
			stdoutBuf += chunk;
			let newlineIdx = stdoutBuf.indexOf('\n');
			while (newlineIdx !== -1) {
				const line = stdoutBuf.slice(0, newlineIdx).trim();
				stdoutBuf = stdoutBuf.slice(newlineIdx + 1);
				if (line) {
					try {
						handleMessage(JSON.parse(line));
					} catch {
						// Ignore non-JSON noise if a dependency writes to stdout.
					}
				}
				newlineIdx = stdoutBuf.indexOf('\n');
			}
		});

		child.stderr.setEncoding('utf8');
		child.stderr.on('data', (chunk) => {
			stderrBuf += chunk;
			if (stderrBuf.length > 8192) {
				stderrBuf = stderrBuf.slice(-8192);
			}
		});

		child.on('error', (err) => {
			const wrapped = new Error(`Failed to spawn uvx pocket-tts worker: ${err.message}`);
			settleReject(wrapped);
			rejectActive(wrapped);
		});

		child.on('exit', (code, signalName) => {
			closed = true;
			const detail = stderrBuf.trim();
			const reason = signalName
				? `signal ${signalName}`
				: `exit code ${code ?? 'unknown'}`;
			const err = new Error(
				`Pocket TTS worker exited unexpectedly (${reason})${detail ? `: ${detail}` : ''}`,
			);
			settleReject(err);
			rejectActive(err);
		});
	});

	const readyInfo = await readyPromise;

	const sendRequest = (payload, { onProgress = null, timeoutMs = 1800000 } = {}) => {
		if (closed) {
			return Promise.reject(new Error('Pocket TTS worker is already closed.'));
		}
		if (activeRequest) {
			return Promise.reject(new Error('Pocket TTS worker already has an in-flight request.'));
		}
		const id = `req-${nextReqId++}`;
		return new Promise((resolve, reject) => {
			const timer =
				timeoutMs > 0
					? setTimeout(() => {
							rejectActive(
								new Error(`Pocket TTS request ${id} timed out after ${Math.round(timeoutMs / 1000)}s.`),
							);
						}, timeoutMs)
					: null;
			activeRequest = { id, resolve, reject, onProgress, timer };
			child.stdin.write(`${JSON.stringify({ ...payload, id })}\n`, (err) => {
				if (err) {
					rejectActive(new Error(`Failed to write to Pocket TTS worker: ${err.message}`));
				}
			});
		});
	};

	const close = async () => {
		if (closed) return;
		const exitPromise = new Promise((resolve) => {
			child.once('exit', () => resolve());
		});
		try {
			if (!activeRequest && child.stdin.writable) {
				child.stdin.write(`${JSON.stringify({ id: `req-${nextReqId++}`, op: 'shutdown' })}\n`);
			}
			child.stdin.end();
		} catch {
			// Fall through to forced kill if stdin is already broken.
		}
		const killTimer = setTimeout(() => {
			if (!closed) child.kill();
		}, 5000);
		await exitPromise;
		clearTimeout(killTimer);
	};

	return {
		readyInfo,
		cpu,
		synthesizePost({ outputPath, chunks, onProgress = null, timeoutMs = 1800000 }) {
			return sendRequest(
				{
					op: 'synthesize_post',
					outputPath,
					chunks: chunks.map((c) => ({
						text: c.text,
						pauseAfterMs: c.pauseAfterMs ?? 0,
					})),
				},
				{ onProgress, timeoutMs },
			);
		},
		close,
	};
}

export function synthesizeChunk({ voicePath, text, outputPath, timeoutMs = 120000 }) {
	const args = [
		'pocket-tts',
		'generate',
		'--voice',
		voicePath,
		'--text',
		text,
		'--output-path',
		outputPath,
		'--quiet',
	];
	const result = spawnSync('uvx', args, {
		encoding: 'utf8',
		stdio: ['ignore', 'pipe', 'pipe'],
		timeout: timeoutMs,
	});

	if (result.error) {
		throw new Error(`Failed to run uvx pocket-tts: ${result.error.message}`);
	}
	if (result.status !== 0) {
		const detail = (result.stderr || result.stdout || '').trim();
		throw new Error(`uvx pocket-tts exited with code ${result.status}${detail ? `: ${detail}` : ''}`);
	}
	if (!fs.existsSync(outputPath) || fs.statSync(outputPath).size < 44) {
		throw new Error(`uvx pocket-tts did not produce a valid WAV at ${outputPath}`);
	}
}

function encodeWavToMp3(wavPath, mp3Path) {
	const tmpMp3 = `${mp3Path}.${randomUUID()}.tmp.mp3`;
	try {
		const result = spawnSync(
			'ffmpeg',
			['-y', '-i', wavPath, '-ac', '1', '-b:a', '96k', '-codec:a', 'libmp3lame', tmpMp3],
			{ encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 120000 },
		);
		if (result.error) {
			throw new Error(`ffmpeg failed: ${result.error.message}`);
		}
		if (result.status !== 0 || !fs.existsSync(tmpMp3) || fs.statSync(tmpMp3).size === 0) {
			const detail = (result.stderr || '').trim();
			throw new Error(`ffmpeg exited with code ${result.status}${detail ? `: ${detail}` : ''}`);
		}
		fs.renameSync(tmpMp3, mp3Path);
	} catch (err) {
		if (fs.existsSync(tmpMp3)) fs.unlinkSync(tmpMp3);
		throw err;
	}
}

function writeFileAtomic(filePath, data) {
	fs.mkdirSync(path.dirname(filePath), { recursive: true });
	const tmpPath = `${filePath}.${randomUUID()}.tmp`;
	try {
		fs.writeFileSync(tmpPath, data);
		fs.renameSync(tmpPath, filePath);
	} catch (err) {
		if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
		throw err;
	}
}

export function readAudioManifest() {
	if (!fs.existsSync(MANIFEST_PATH)) {
		return { generatedAt: new Date().toISOString(), entries: {} };
	}
	const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
	if (!parsed || typeof parsed !== 'object' || typeof parsed.entries !== 'object' || !parsed.entries) {
		throw new Error(`Malformed audio manifest at ${MANIFEST_PATH}`);
	}
	return {
		generatedAt: typeof parsed.generatedAt === 'string' ? parsed.generatedAt : new Date().toISOString(),
		entries: { ...parsed.entries },
	};
}

export function writeAudioManifest(manifest) {
	const sortedEntries = {};
	for (const key of Object.keys(manifest.entries).sort()) {
		sortedEntries[key] = manifest.entries[key];
	}
	const payload = {
		generatedAt: manifest.generatedAt || new Date().toISOString(),
		entries: sortedEntries,
	};
	writeFileAtomic(MANIFEST_PATH, `${JSON.stringify(payload, null, 2)}\n`);
	return payload;
}

export function upsertAudioManifestEntry(slug, entry) {
	const manifest = readAudioManifest();
	const now = entry.generatedAt || new Date().toISOString();
	manifest.generatedAt = now;
	manifest.entries[slug] = {
		src: entry.src,
		durationSeconds: entry.durationSeconds,
		generatedAt: now,
		format: entry.format,
	};
	return writeAudioManifest(manifest);
}

export function hasValidAudio(slug, manifest = readAudioManifest()) {
	const entry = manifest.entries?.[slug];
	if (!entry || typeof entry.src !== 'string' || typeof entry.durationSeconds !== 'number') {
		return false;
	}
	if (entry.durationSeconds <= 0 || !entry.src.startsWith('/audio/blog/')) {
		return false;
	}
	const diskPath = path.join(REPO_ROOT, 'public', entry.src.replace(/^\/+/, ''));
	return fs.existsSync(diskPath) && fs.statSync(diskPath).size > 0;
}

export function prepareBlogPostTts(slug) {
	const postPath = resolveBlogPostPath(slug);
	const raw = fs.readFileSync(postPath, 'utf8');
	const segments = cleanMarkdownToSegments(raw);
	const chunks = chunkSegments(segments, MAX_CHUNK_CHARS);
	const fullSpokenText = segments.map((s) => s.text).join('\n\n');
	if (hasRemainingEmojis(fullSpokenText)) {
		throw new Error(`Emoji survived markdown cleaning for slug "${slug}".`);
	}
	return { slug, postPath, segments, chunks, fullSpokenText };
}

export async function generateBlogPostAudio({
	slug,
	voicePath,
	dryRun = false,
	force = false,
	keepWav = false,
	workers = null,
	threads = null,
	steps = null,
	quantize = false,
	worker = null,
	onChunkProgress = null,
	onWorkerReady = null,
}) {
	assertVoiceExists(voicePath);
	const prepared = prepareBlogPostTts(slug);
	if (prepared.chunks.length === 0) {
		throw new Error(`Blog post "${slug}" produced zero speakable chunks.`);
	}

	if (!dryRun && !force && hasValidAudio(slug)) {
		const existing = readAudioManifest().entries[slug];
		return { status: 'skipped', slug, chunks: prepared.chunks.length, entry: existing };
	}

	if (dryRun) {
		return {
			status: 'dry-run',
			slug,
			postPath: prepared.postPath,
			chunks: prepared.chunks,
			charCount: prepared.fullSpokenText.length,
			emojiCount: 0,
		};
	}

	const ownsWorker = !worker;
	const activeWorker =
		worker ||
		(await createPocketTtsWorker({
			voicePath,
			workers,
			threads,
			steps,
			quantize,
		}));
	if (ownsWorker && onWorkerReady) {
		onWorkerReady(activeWorker.readyInfo);
	}

	const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `tts-blog-${slug}-`));
	try {
		const tmpWavPath = path.join(tmpDir, `${slug}.wav`);
		const synthResult = await activeWorker.synthesizePost({
			outputPath: tmpWavPath,
			chunks: prepared.chunks,
			onProgress: (completed, total, chunkIndex) => {
				if (onChunkProgress) {
					onChunkProgress(completed, total, prepared.chunks[chunkIndex]);
				}
			},
		});

		fs.mkdirSync(AUDIO_DIR, { recursive: true });
		const wavPath = path.join(AUDIO_DIR, `${slug}.wav`);
		const mp3Path = path.join(AUDIO_DIR, `${slug}.mp3`);

		let format = 'wav';
		let src = `/audio/blog/${slug}.wav`;
		if (!keepWav && hasFfmpeg()) {
			encodeWavToMp3(tmpWavPath, mp3Path);
			if (fs.existsSync(wavPath)) fs.unlinkSync(wavPath);
			format = 'mp3';
			src = `/audio/blog/${slug}.mp3`;
		} else {
			writeFileAtomic(wavPath, fs.readFileSync(tmpWavPath));
			if (fs.existsSync(mp3Path)) fs.unlinkSync(mp3Path);
		}

		const entry = {
			src,
			durationSeconds: synthResult.durationSeconds,
			generatedAt: new Date().toISOString(),
			format,
		};
		upsertAudioManifestEntry(slug, entry);
		return {
			status: 'generated',
			slug,
			chunks: prepared.chunks.length,
			elapsedSeconds: synthResult.elapsedSeconds,
			entry,
		};
	} finally {
		fs.rmSync(tmpDir, { recursive: true, force: true });
		if (ownsWorker) {
			await activeWorker.close();
		}
	}
}

import {
	generateBlogPostAudio,
	resolveVoicePath,
} from './tts-blog-lib.mjs';

function printUsage() {
	console.log(
		'Usage: npm run tts:blog -- <slug> [--voice <path>] [--dry-run] [--force] [--keep-wav]',
	);
}

function parseArgs(argv) {
	let slug = null;
	let voice = null;
	let dryRun = false;
	let force = false;
	let keepWav = false;

	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		if (arg === '--help' || arg === '-h') {
			printUsage();
			process.exit(0);
		} else if (arg === '--dry-run') {
			dryRun = true;
		} else if (arg === '--force') {
			force = true;
		} else if (arg === '--keep-wav') {
			keepWav = true;
		} else if (arg === '--voice') {
			const next = argv[i + 1];
			if (!next || next.startsWith('--')) {
				throw new Error('Missing value for --voice.');
			}
			voice = next;
			i += 1;
		} else if (arg.startsWith('--')) {
			throw new Error(`Unknown option: ${arg}`);
		} else if (!slug) {
			slug = arg;
		} else {
			throw new Error(`Unexpected positional argument: ${arg}`);
		}
	}

	if (!slug) {
		throw new Error('Missing required <slug> argument.');
	}

	return { slug, voice: resolveVoicePath(voice), dryRun, force, keepWav };
}

try {
	const options = parseArgs(process.argv.slice(2));
	const result = generateBlogPostAudio({
		slug: options.slug,
		voicePath: options.voice,
		dryRun: options.dryRun,
		force: options.force,
		keepWav: options.keepWav,
		onChunkProgress: (index, total) => {
			process.stdout.write(`  [${options.slug}] chunk ${index}/${total}\r`);
		},
	});

	if (result.status === 'dry-run') {
		const maxLen = Math.max(...result.chunks.map((c) => c.text.length));
		console.log(
			`[dry-run] ${result.slug}: ${result.chunks.length} chunks, ${result.charCount} chars, maxChunk=${maxLen}, emojis=${result.emojiCount}`,
		);
		console.log(`  preview: ${result.chunks[0].text.slice(0, 140)}`);
	} else if (result.status === 'skipped') {
		console.log(
			`[skip] ${result.slug}: audio already exists (${result.entry.src}, ${result.entry.durationSeconds}s). Use --force to regenerate.`,
		);
	} else {
		process.stdout.write('\n');
		console.log(
			`[ok] ${result.slug}: ${result.entry.src} (${result.entry.durationSeconds}s, ${result.entry.format}, ${result.chunks} chunks)`,
		);
	}
} catch (err) {
	console.error(`Error: ${err.message}`);
	process.exit(1);
}

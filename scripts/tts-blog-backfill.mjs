import {
	assertVoiceExists,
	generateBlogPostAudio,
	hasValidAudio,
	listBlogSlugs,
	readAudioManifest,
	resolveVoicePath,
} from './tts-blog-lib.mjs';

function printUsage() {
	console.log(
		'Usage: npm run tts:blog:backfill -- [--dry-run] [--force] [--limit <n>] [--voice <path>] [--keep-wav]',
	);
}

function parseArgs(argv) {
	let voice = null;
	let dryRun = false;
	let force = false;
	let keepWav = false;
	let limit = null;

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
		} else if (arg === '--limit') {
			const next = argv[i + 1];
			const parsed = Number.parseInt(next, 10);
			if (!next || !/^\d+$/.test(next) || parsed <= 0) {
				throw new Error(`Invalid --limit value "${next}". Expected a positive integer.`);
			}
			limit = parsed;
			i += 1;
		} else {
			throw new Error(`Unknown argument: ${arg}`);
		}
	}

	return { voice: resolveVoicePath(voice), dryRun, force, keepWav, limit };
}

try {
	const options = parseArgs(process.argv.slice(2));
	assertVoiceExists(options.voice);

	const allSlugs = listBlogSlugs();
	const manifest = readAudioManifest();
	const pendingSlugs = options.force
		? allSlugs
		: allSlugs.filter((slug) => !hasValidAudio(slug, manifest));
	const skippedCount = allSlugs.length - pendingSlugs.length;
	const targetSlugs = options.limit ? pendingSlugs.slice(0, options.limit) : pendingSlugs;

	let generatedCount = 0;
	let dryRunCount = 0;
	let totalChunks = 0;
	let maxChunkLen = 0;
	const failures = [];

	console.log(
		`Found ${allSlugs.length} blog posts (${skippedCount} already have audio, ${targetSlugs.length} queued${options.dryRun ? ', dry-run' : ''}).`,
	);

	for (let i = 0; i < targetSlugs.length; i++) {
		const slug = targetSlugs[i];
		try {
			const result = generateBlogPostAudio({
				slug,
				voicePath: options.voice,
				dryRun: options.dryRun,
				force: options.force,
				keepWav: options.keepWav,
				onChunkProgress: (idx, total) => {
					process.stdout.write(`  [${i + 1}/${targetSlugs.length}] ${slug}: chunk ${idx}/${total}\r`);
				},
			});

			if (result.status === 'dry-run') {
				dryRunCount += 1;
				totalChunks += result.chunks.length;
				const postMax = Math.max(...result.chunks.map((c) => c.text.length));
				if (postMax > maxChunkLen) maxChunkLen = postMax;
				console.log(
					`[dry-run ${i + 1}/${targetSlugs.length}] ${slug}: ${result.chunks.length} chunks, ${result.charCount} chars, maxChunk=${postMax}, emojis=0`,
				);
			} else if (result.status === 'generated') {
				generatedCount += 1;
				totalChunks += result.chunks;
				process.stdout.write('\n');
				console.log(
					`[ok ${i + 1}/${targetSlugs.length}] ${slug}: ${result.entry.src} (${result.entry.durationSeconds}s, ${result.entry.format})`,
				);
			}
		} catch (err) {
			failures.push({ slug, message: err.message });
			console.error(`[fail] ${slug}: ${err.message}`);
		}
	}

	if (options.dryRun) {
		console.log(
			`Backfill dry-run complete: ${dryRunCount} checked, ${skippedCount} skipped, ${totalChunks} total chunks, maxChunk=${maxChunkLen}, ${failures.length} failed.`,
		);
	} else {
		console.log(
			`Backfill complete: ${generatedCount} generated, ${skippedCount} skipped, ${totalChunks} total chunks, ${failures.length} failed.`,
		);
	}

	if (failures.length > 0) {
		process.exit(1);
	}
} catch (err) {
	console.error(`Error: ${err.message}`);
	process.exit(1);
}

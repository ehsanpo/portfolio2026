import {
	assertVoiceExists,
	createPocketTtsWorker,
	generateBlogPostAudio,
	hasValidAudio,
	listBlogSlugs,
	readAudioManifest,
	resolveCpuConfig,
	resolveVoicePath,
} from './tts-blog-lib.mjs';

function printUsage() {
	console.log(
		'Usage: npm run tts:blog:backfill -- [--dry-run] [--force] [--limit <n>] [--voice <path>] [--workers <n>] [--threads <n>] [--steps <n>] [--quantize] [--keep-wav]',
	);
}

function parsePositiveInt(flag, value) {
	const parsed = Number.parseInt(value, 10);
	if (!value || !/^\d+$/.test(value) || parsed <= 0) {
		throw new Error(`Invalid ${flag} value "${value}". Expected a positive integer.`);
	}
	return parsed;
}

function parseArgs(argv) {
	let voice = null;
	let workers = null;
	let threads = null;
	let steps = null;
	let quantize = false;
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
		} else if (arg === '--quantize') {
			quantize = true;
		} else if (arg === '--voice') {
			const next = argv[i + 1];
			if (!next || next.startsWith('--')) {
				throw new Error('Missing value for --voice.');
			}
			voice = next;
			i += 1;
		} else if (arg === '--limit') {
			limit = parsePositiveInt('--limit', argv[i + 1]);
			i += 1;
		} else if (arg === '--workers') {
			workers = parsePositiveInt('--workers', argv[i + 1]);
			i += 1;
		} else if (arg === '--threads') {
			threads = parsePositiveInt('--threads', argv[i + 1]);
			i += 1;
		} else if (arg === '--steps') {
			steps = parsePositiveInt('--steps', argv[i + 1]);
			i += 1;
		} else {
			throw new Error(`Unknown argument: ${arg}`);
		}
	}

	const cpu = resolveCpuConfig({ workers, threads });
	return {
		voice: resolveVoicePath(voice),
		workers: cpu.workers,
		threads: cpu.threads,
		steps,
		quantize,
		dryRun,
		force,
		keepWav,
		limit,
	};
}

let activeWorker = null;
let interrupted = false;

async function shutdownWorker(exitCode) {
	interrupted = true;
	if (activeWorker) {
		const w = activeWorker;
		activeWorker = null;
		try {
			await w.close();
		} catch {
			// Best-effort cleanup on signal.
		}
	}
	process.exit(exitCode);
}

process.on('SIGINT', () => {
	process.stderr.write('\nInterrupted (SIGINT). Progress saved; shutting down Pocket TTS worker...\n');
	void shutdownWorker(130);
});
process.on('SIGTERM', () => {
	process.stderr.write('\nTerminated (SIGTERM). Progress saved; shutting down Pocket TTS worker...\n');
	void shutdownWorker(143);
});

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
		`Found ${allSlugs.length} blog posts (${skippedCount} already have audio, ${targetSlugs.length} queued${options.dryRun ? ', dry-run' : ''}; workers=${options.workers}, threads=${options.threads}).`,
	);

	if (!options.dryRun && targetSlugs.length > 0) {
		console.log(
			`Starting persistent Pocket TTS worker (workers=${options.workers}, threads=${options.threads}${options.steps ? `, steps=${options.steps}` : ''}${options.quantize ? ', quantize=true' : ''})...`,
		);
		activeWorker = await createPocketTtsWorker({
			voicePath: options.voice,
			workers: options.workers,
			threads: options.threads,
			steps: options.steps,
			quantize: options.quantize,
		});
		console.log(
			`Worker ready in ${activeWorker.readyInfo.loadSeconds}s (sr=${activeWorker.readyInfo.sampleRate}Hz).`,
		);
	}

	for (let i = 0; i < targetSlugs.length; i++) {
		if (interrupted) break;
		const slug = targetSlugs[i];
		try {
			const result = await generateBlogPostAudio({
				slug,
				voicePath: options.voice,
				dryRun: options.dryRun,
				force: options.force,
				keepWav: options.keepWav,
				workers: options.workers,
				threads: options.threads,
				steps: options.steps,
				quantize: options.quantize,
				worker: activeWorker,
				onChunkProgress: (completed, total) => {
					process.stdout.write(`  [${i + 1}/${targetSlugs.length}] ${slug}: chunk ${completed}/${total}\r`);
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
				const rtf =
					result.elapsedSeconds > 0
						? `, ${(result.entry.durationSeconds / result.elapsedSeconds).toFixed(2)}x RT`
						: '';
				console.log(
					`[ok ${i + 1}/${targetSlugs.length}] ${slug}: ${result.entry.src} (${result.entry.durationSeconds}s, ${result.entry.format}, ${result.elapsedSeconds}s${rtf})`,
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
		process.exitCode = 1;
	}
} catch (err) {
	console.error(`Error: ${err.message}`);
	process.exitCode = 1;
} finally {
	if (activeWorker) {
		const w = activeWorker;
		activeWorker = null;
		await w.close();
	}
}

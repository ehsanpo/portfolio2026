import {
	createPocketTtsWorker,
	generateBlogPostAudio,
	hasValidAudio,
	resolveCpuConfig,
	resolveVoicePath,
} from './tts-blog-lib.mjs';

function printUsage() {
	console.log(
		'Usage: npm run tts:blog -- <slug> [--voice <path>] [--workers <n>] [--threads <n>] [--steps <n>] [--quantize] [--dry-run] [--force] [--keep-wav]',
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
	let slug = null;
	let voice = null;
	let workers = null;
	let threads = null;
	let steps = null;
	let quantize = false;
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
		} else if (arg === '--quantize') {
			quantize = true;
		} else if (arg === '--voice') {
			const next = argv[i + 1];
			if (!next || next.startsWith('--')) {
				throw new Error('Missing value for --voice.');
			}
			voice = next;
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

	const cpu = resolveCpuConfig({ workers, threads });
	return {
		slug,
		voice: resolveVoicePath(voice),
		workers: cpu.workers,
		threads: cpu.threads,
		steps,
		quantize,
		dryRun,
		force,
		keepWav,
	};
}

let activeWorker = null;

async function shutdownWorker(exitCode) {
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
	process.stderr.write('\nInterrupted (SIGINT). Shutting down Pocket TTS worker...\n');
	void shutdownWorker(130);
});
process.on('SIGTERM', () => {
	process.stderr.write('\nTerminated (SIGTERM). Shutting down Pocket TTS worker...\n');
	void shutdownWorker(143);
});

try {
	const options = parseArgs(process.argv.slice(2));
	const needsWorker = !options.dryRun && (options.force || !hasValidAudio(options.slug));

	if (needsWorker) {
		console.log(
			`Starting Pocket TTS worker (workers=${options.workers}, threads=${options.threads}${options.steps ? `, steps=${options.steps}` : ''}${options.quantize ? ', quantize=true' : ''})...`,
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

	const result = await generateBlogPostAudio({
		slug: options.slug,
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
			process.stdout.write(`  [${options.slug}] chunk ${completed}/${total}\r`);
		},
	});

	if (result.status === 'dry-run') {
		const maxLen = Math.max(...result.chunks.map((c) => c.text.length));
		console.log(
			`[dry-run] ${result.slug}: ${result.chunks.length} chunks, ${result.charCount} chars, maxChunk=${maxLen}, emojis=${result.emojiCount} (workers=${options.workers}, threads=${options.threads})`,
		);
		console.log(`  preview: ${result.chunks[0].text.slice(0, 140)}`);
	} else if (result.status === 'skipped') {
		console.log(
			`[skip] ${result.slug}: audio already exists (${result.entry.src}, ${result.entry.durationSeconds}s). Use --force to regenerate.`,
		);
	} else {
		process.stdout.write('\n');
		const rtf =
			result.elapsedSeconds > 0
				? `, ${(result.entry.durationSeconds / result.elapsedSeconds).toFixed(2)}x RT`
				: '';
		console.log(
			`[ok] ${result.slug}: ${result.entry.src} (${result.entry.durationSeconds}s, ${result.entry.format}, ${result.chunks} chunks, ${result.elapsedSeconds}s${rtf})`,
		);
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

const DECK_CLICK_SRC = "/audio/sfx/deck-click.mp3";
const DECK_CLICK_GAIN = 0.6;

type WindowWithWebkitAudio = Window & {
	webkitAudioContext?: typeof AudioContext;
};

export interface DeckClickOptions {
	muted?: boolean;
}

let audioContext: AudioContext | null = null;
let decodedBuffer: AudioBuffer | null = null;
let loadPromise: Promise<AudioBuffer | null> | null = null;
let fallbackAudio: HTMLAudioElement | null = null;

function getAudioContext(): AudioContext | null {
	if (typeof window === "undefined") return null;
	if (audioContext) return audioContext;

	const AudioCtor =
		window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
	if (!AudioCtor) return null;

	try {
		audioContext = new AudioCtor();
		return audioContext;
	} catch {
		return null;
	}
}

function ensureDecodedBuffer(ctx: AudioContext): Promise<AudioBuffer | null> {
	if (decodedBuffer) return Promise.resolve(decodedBuffer);
	if (loadPromise) return loadPromise;

	loadPromise = fetch(DECK_CLICK_SRC)
		.then((response) => {
			if (!response.ok) return null;
			return response.arrayBuffer();
		})
		.then((bytes) => {
			if (!bytes) return null;
			return ctx.decodeAudioData(bytes);
		})
		.then((buffer) => {
			if (buffer) {
				decodedBuffer = buffer;
			} else {
				loadPromise = null;
			}
			return buffer;
		})
		.catch(() => {
			loadPromise = null;
			return null;
		});

	return loadPromise;
}

function playDecodedBuffer(ctx: AudioContext, buffer: AudioBuffer): void {
	const startPlayback = () => {
		try {
			const source = ctx.createBufferSource();
			const gain = ctx.createGain();
			source.buffer = buffer;
			gain.gain.value = DECK_CLICK_GAIN;
			source.connect(gain);
			gain.connect(ctx.destination);
			source.onended = () => {
				source.disconnect();
				gain.disconnect();
			};
			source.start(0);
		} catch {
			// Ignore playback failures in restricted audio environments.
		}
	};

	if (ctx.state === "suspended") {
		void ctx.resume().then(startPlayback).catch(() => {});
		return;
	}

	startPlayback();
}

function playFallbackElement(): void {
	if (typeof Audio === "undefined") return;

	try {
		if (!fallbackAudio) {
			fallbackAudio = new Audio(DECK_CLICK_SRC);
			fallbackAudio.preload = "auto";
		}

		const cloned = fallbackAudio.cloneNode(true);
		const player =
			cloned instanceof HTMLAudioElement ? cloned : new Audio(DECK_CLICK_SRC);
		player.volume = DECK_CLICK_GAIN;
		const playResult = player.play();
		if (playResult && typeof playResult.catch === "function") {
			playResult.catch(() => {});
		}
	} catch {
		// Ignore autoplay or environment restrictions.
	}
}

export function playDeckClick(options?: DeckClickOptions): void {
	if (options?.muted || typeof window === "undefined") return;

	try {
		const ctx = getAudioContext();
		if (ctx) {
			if (decodedBuffer) {
				playDecodedBuffer(ctx, decodedBuffer);
				return;
			}

			void ensureDecodedBuffer(ctx);
			if (ctx.state === "suspended") {
				void ctx.resume().catch(() => {});
			}
			playFallbackElement();
			return;
		}

		playFallbackElement();
	} catch {
		// Never throw from UI SFX.
	}
}

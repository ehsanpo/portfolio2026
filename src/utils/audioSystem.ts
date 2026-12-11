import { useAudioStore, type ArticleTrackInput, type Track } from "@/store/useAudioStore";

export const AZ_RADIO_STREAM_URL = "https://radio.ehsan-pourhadi.com/stream.mp3";
export const AZ_RADIO_NOW_PLAYING_URL = "https://radio.ehsan-pourhadi.com/api/now-playing";

export const AUDIO_ISLAND_TOGGLE_EVENT = "az-audio-island:toggle";
export const AUDIO_ISLAND_OPEN_EVENT = "az-audio-island:open";
export const AUDIO_ISLAND_SYNC_EVENT = "az-audio-island:sync";
export const AUDIO_ISLAND_STATE_EVENT = "az-audio-island:state";

export const ARTICLE_PLAYBACK_RATES = [1, 1.25, 1.5, 1.75, 2] as const;
export type ArticlePlaybackRate = (typeof ARTICLE_PLAYBACK_RATES)[number];

export interface RadioNowPlaying {
	title: string;
	artist: string;
	album?: string;
	duration?: number;
	show?: string;
}

export async function fetchAzRadioNowPlaying(
	signal?: AbortSignal
): Promise<RadioNowPlaying | null> {
	try {
		const response = await fetch(AZ_RADIO_NOW_PLAYING_URL, {
			signal,
			headers: { Accept: "application/json" },
		});
		if (!response.ok) return null;

		const data: unknown = await response.json();
		if (!data || typeof data !== "object") return null;

		const record = data as Record<string, unknown>;
		const nowPlaying = record.nowPlaying;
		if (!nowPlaying || typeof nowPlaying !== "object") return null;

		const np = nowPlaying as Record<string, unknown>;
		const title = typeof np.title === "string" ? np.title.trim() : "";
		const artist = typeof np.artist === "string" ? np.artist.trim() : "";
		if (!title && !artist) return null;

		const album = typeof np.album === "string" && np.album.trim() ? np.album.trim() : undefined;
		const duration =
			typeof np.duration === "number" && Number.isFinite(np.duration) ? np.duration : undefined;

		let show: string | undefined;
		if (record.context && typeof record.context === "object") {
			const ctx = record.context as Record<string, unknown>;
			if (ctx.time && typeof ctx.time === "object") {
				const time = ctx.time as Record<string, unknown>;
				if (typeof time.show === "string" && time.show.trim()) {
					show = time.show.trim();
				}
			}
		}

		return { title, artist, album, duration, show };
	} catch {
		return null;
	}
}

export const AZ_RADIO_TRACK: Track = {
	id: "az-radio-live",
	title: "AZ-Radi0 — 24/7 AI Radio",
	artist: "Absolute Zero Live Stream",
	duration: "LIVE",
	src: AZ_RADIO_STREAM_URL,
	kind: "radio",
};

export const SOUNDCLOUD_PROFILE_URL = "https://soundcloud.com/eprumental";
export const SOUNDCLOUD_WIDGET_URL =
	"https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/eprumental&color=%23f4b829&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false";

export type RadioStreamStatus = "idle" | "connecting" | "live" | "error";

export function isLiveStreamSrc(src?: string | null): boolean {
	if (!src) return false;
	return src === AZ_RADIO_STREAM_URL || src.includes("radio.ehsan-pourhadi.com");
}

export function isLiveRadioTrack(track?: Track | null): boolean {
	if (!track) return false;
	return track.kind === "radio" || track.id === AZ_RADIO_TRACK.id || isLiveStreamSrc(track.src);
}

export function isArticleTrack(track?: Track | null): boolean {
	if (!track) return false;
	return track.kind === "article" || track.id.startsWith("article:");
}

export function getArticleTrackId(slug: string): string {
	return `article:${slug}`;
}

export function openGlobalAudioIsland(mode: "minimal" | "full" = "full"): void {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent(AUDIO_ISLAND_OPEN_EVENT, { detail: { mode } }));
}

export function toggleArticleAudio(article: ArticleTrackInput): void {
	audioManager.resume();
	const state = useAudioStore.getState();
	const targetId = getArticleTrackId(article.slug);
	const isSameArticle = state.currentTrack?.id === targetId;

	if (isSameArticle && state.isPlaying) {
		state.pauseTrack();
		return;
	}

	if (isSameArticle) {
		state.resumeTrack();
		openGlobalAudioIsland("full");
		return;
	}

	state.playArticle(article);
	openGlobalAudioIsland("full");
}

type StatusListener = (status: RadioStreamStatus) => void;
let currentRadioStatus: RadioStreamStatus = "idle";
const statusListeners = new Set<StatusListener>();

export function getRadioStreamStatus(): RadioStreamStatus {
	return currentRadioStatus;
}

export function setRadioStreamStatus(status: RadioStreamStatus): void {
	if (currentRadioStatus === status) return;
	currentRadioStatus = status;
	statusListeners.forEach((listener) => listener(status));
}

export function subscribeRadioStreamStatus(listener: StatusListener): () => void {
	statusListeners.add(listener);
	listener(currentRadioStatus);
	return () => {
		statusListeners.delete(listener);
	};
}

export function toggleAzRadioStream(): void {
	audioManager.resume();
	const state = useAudioStore.getState();
	const isRadioActive = isLiveRadioTrack(state.currentTrack);

	if (isRadioActive && state.isPlaying) {
		state.pauseTrack();
		return;
	}

	if (isRadioActive) {
		setRadioStreamStatus("connecting");
		state.resumeTrack();
		return;
	}

	setRadioStreamStatus("connecting");
	state.playTrack(AZ_RADIO_TRACK);
}

export const MASTER_SKEU_STYLES = `
.master-skeu-panel {
	border-radius: 24px;
	border: 1px solid rgba(5, 8, 9, 0.12);
	background: linear-gradient(145deg, rgba(255, 255, 255, 0.94), rgba(218, 211, 202, 0.94));
	color: #17140f;
	box-shadow: 0 24px 60px rgba(5, 8, 9, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.65);
}

.dark .master-skeu-panel {
	border-color: rgba(255, 255, 255, 0.08);
	background: linear-gradient(5deg, #1f1f1f, #313131);
	color: #f2efe7;
	box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.master-skeu-inset {
	border-radius: 18px;
	border: 1px solid rgba(5, 8, 9, 0.08);
	background: linear-gradient(145deg, rgba(255, 255, 255, 0.55), rgba(218, 211, 202, 0.55));
	box-shadow: inset 0 2px 6px rgba(5, 8, 9, 0.12), inset 0 -1px 0 rgba(255, 255, 255, 0.55);
}

.dark .master-skeu-inset {
	border-color: rgba(255, 255, 255, 0.05);
	background: linear-gradient(145deg, #070707, #0c0c0c);
	box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.8), inset 0 -1px 0 rgba(255, 255, 255, 0.03);
}

.master-skeu-button {
	border-radius: 9999px;
	border: 1px solid rgba(5, 8, 9, 0.12);
	background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(218, 211, 202, 0.9));
	box-shadow: 0 6px 14px rgba(5, 8, 9, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.7);
	transition: transform 150ms ease, box-shadow 150ms ease, background 150ms ease;
	cursor: pointer;
}

.master-skeu-button:active {
	transform: translateY(1px);
	box-shadow: 0 3px 8px rgba(5, 8, 9, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

.dark .master-skeu-button {
	border-color: rgba(255, 255, 255, 0.08);
	background: linear-gradient(145deg, #141414, #060606);
	box-shadow: 0 8px 20px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.master-skeu-button-primary {
	border-radius: 9999px;
	border: 1px solid rgba(5, 8, 9, 0.15);
	background: linear-gradient(145deg, var(--primary), oklch(78% 0.175 88.49));
	color: #050809;
	box-shadow: 0 10px 22px rgba(5, 8, 9, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.35);
	transition: transform 150ms ease, box-shadow 150ms ease;
	cursor: pointer;
}

.master-skeu-button-primary:active {
	transform: translateY(1px);
}

.dark .master-skeu-button-primary {
	border-color: rgba(255, 255, 255, 0.08);
	box-shadow: 0 12px 26px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.master-skeu-list-item {
	border-radius: 14px;
	border: 1px solid rgba(5, 8, 9, 0.08);
	background: rgba(255, 255, 255, 0.65);
	transition: transform 150ms ease, box-shadow 150ms ease, background 150ms ease;
	cursor: pointer;
}

.master-skeu-list-item:hover {
	transform: translateY(-1px);
	box-shadow: 0 10px 20px rgba(5, 8, 9, 0.12);
}

.dark .master-skeu-list-item {
	border-color: rgba(255, 255, 255, 0.06);
	background: rgba(14, 14, 14, 0.85);
}

.master-skeu-list-item-active {
	border-radius: 14px;
	border: 1px solid rgba(5, 8, 9, 0.12);
	background: linear-gradient(145deg, rgba(255, 236, 168, 0.92), rgb(252, 180, 0));
	box-shadow: 0 14px 28px rgba(5, 8, 9, 0.2);
	color: #050809;
	cursor: pointer;
}

.dark .master-skeu-list-item-active {
	border-color: rgba(255, 255, 255, 0.08);
	box-shadow: 0 18px 32px rgba(0, 0, 0, 0.6);
}

.master-skeu-track {
	border-radius: 999px;
	background: rgba(5, 8, 9, 0.14);
	box-shadow: inset 0 1px 2px rgba(5, 8, 9, 0.2);
}

.dark .master-skeu-track {
	background: rgba(255, 255, 255, 0.12);
}

.master-skeu-knob {
	border-radius: 999px;
	background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(218, 211, 202, 0.95));
	border: 1px solid rgba(5, 8, 9, 0.18);
	box-shadow: 0 6px 12px rgba(5, 8, 9, 0.22);
}

.dark .master-skeu-knob {
	background: linear-gradient(145deg, #1b1b1b, #080808);
	border-color: rgba(255, 255, 255, 0.14);
	box-shadow: 0 6px 16px rgba(0, 0, 0, 0.7);
}
`;

interface WindowWithWebkitAudio extends Window {
	webkitAudioContext?: typeof AudioContext;
}

// Singleton pattern to manage AudioContext, DynamicsCompressor, Filters, and AnalyserNode
class AudioContextManager {
	private static instance: AudioContextManager;
	private audioContext: AudioContext | null = null;
	private analyser: AnalyserNode | null = null;
	private source: MediaElementAudioSourceNode | null = null;

	private lowCutFilter: BiquadFilterNode | null = null;
	private highCutFilter: BiquadFilterNode | null = null;
	private compressor: DynamicsCompressorNode | null = null;
	private isBypassed = false;

	private constructor() {}

	public static getInstance(): AudioContextManager {
		if (!AudioContextManager.instance) {
			AudioContextManager.instance = new AudioContextManager();
		}
		return AudioContextManager.instance;
	}

	public getContext(): AudioContext {
		if (!this.audioContext) {
			const win = window as WindowWithWebkitAudio;
			const AudioCtx = window.AudioContext ?? win.webkitAudioContext;
			if (!AudioCtx) {
				throw new Error("Web Audio API is not supported in this browser.");
			}
			this.audioContext = new AudioCtx();
		}
		return this.audioContext;
	}

	public getAnalyser(): AnalyserNode {
		if (!this.analyser) {
			const ctx = this.getContext();
			this.analyser = ctx.createAnalyser();
			this.analyser.fftSize = 256;
		}
		return this.analyser;
	}

	private initDspNodes(): void {
		if (this.compressor && this.lowCutFilter && this.highCutFilter) return;
		const ctx = this.getContext();

		this.lowCutFilter = ctx.createBiquadFilter();
		this.lowCutFilter.type = "highpass";
		this.lowCutFilter.frequency.setValueAtTime(30, ctx.currentTime);
		this.lowCutFilter.Q.setValueAtTime(0.707, ctx.currentTime);

		this.highCutFilter = ctx.createBiquadFilter();
		this.highCutFilter.type = "lowpass";
		this.highCutFilter.frequency.setValueAtTime(22000, ctx.currentTime);
		this.highCutFilter.Q.setValueAtTime(0.707, ctx.currentTime);

		this.compressor = ctx.createDynamicsCompressor();
		this.compressor.threshold.setValueAtTime(-18, ctx.currentTime);
		this.compressor.knee.setValueAtTime(12, ctx.currentTime);
		this.compressor.ratio.setValueAtTime(4, ctx.currentTime);
		this.compressor.attack.setValueAtTime(0.003, ctx.currentTime);
		this.compressor.release.setValueAtTime(0.25, ctx.currentTime);
	}

	private updateRouting(): void {
		if (!this.source) return;
		const ctx = this.getContext();
		const analyser = this.getAnalyser();
		this.initDspNodes();

		try {
			this.source.disconnect();
			if (this.lowCutFilter) this.lowCutFilter.disconnect();
			if (this.highCutFilter) this.highCutFilter.disconnect();
			if (this.compressor) this.compressor.disconnect();
			analyser.disconnect();

			if (this.isBypassed) {
				this.source.connect(analyser);
				analyser.connect(ctx.destination);
			} else if (this.lowCutFilter && this.highCutFilter && this.compressor) {
				this.source.connect(this.lowCutFilter);
				this.lowCutFilter.connect(this.highCutFilter);
				this.highCutFilter.connect(this.compressor);
				this.compressor.connect(analyser);
				analyser.connect(ctx.destination);
			} else {
				this.source.connect(analyser);
				analyser.connect(ctx.destination);
			}
		} catch (e) {
			console.warn("Routing reconfiguration error:", e);
		}
	}

	public connectSource(audioElement: HTMLAudioElement): void {
		if (this.source) return;

		const ctx = this.getContext();
		this.getAnalyser();
		this.initDspNodes();

		try {
			this.source = ctx.createMediaElementSource(audioElement);
			this.updateRouting();
		} catch (e) {
			console.warn("Audio source connection failed (likely already connected):", e);
		}
	}

	public setMasteringBypass(bypass: boolean): void {
		this.isBypassed = bypass;
		this.updateRouting();
	}

	public isMasteringBypassed(): boolean {
		return this.isBypassed;
	}

	public setCompressorParams(
		threshold: number,
		ratio: number,
		attack: number,
		release: number,
		knee = 12
	): void {
		this.initDspNodes();
		if (!this.compressor) return;
		const ctx = this.getContext();
		const now = ctx.currentTime;

		this.compressor.threshold.setTargetAtTime(Math.max(-100, Math.min(0, threshold)), now, 0.02);
		this.compressor.ratio.setTargetAtTime(Math.max(1, Math.min(20, ratio)), now, 0.02);
		this.compressor.attack.setTargetAtTime(Math.max(0, Math.min(1, attack)), now, 0.02);
		this.compressor.release.setTargetAtTime(Math.max(0, Math.min(1, release)), now, 0.02);
		this.compressor.knee.setTargetAtTime(Math.max(0, Math.min(40, knee)), now, 0.02);
	}

	public setFilterParams(lowCutFreq: number, highCutFreq: number): void {
		this.initDspNodes();
		const ctx = this.getContext();
		const now = ctx.currentTime;

		if (this.lowCutFilter) {
			this.lowCutFilter.frequency.setTargetAtTime(
				Math.max(10, Math.min(1000, lowCutFreq)),
				now,
				0.02
			);
		}
		if (this.highCutFilter) {
			this.highCutFilter.frequency.setTargetAtTime(
				Math.max(1000, Math.min(24000, highCutFreq)),
				now,
				0.02
			);
		}
	}

	public getDynamicsCompressor(): DynamicsCompressorNode | null {
		this.initDspNodes();
		return this.compressor;
	}

	public getReduction(): number {
		if (!this.compressor || this.isBypassed) return 0;
		return this.compressor.reduction;
	}

	public resume(): void {
		if (this.audioContext && this.audioContext.state === "suspended") {
			void this.audioContext.resume();
		}
	}
}

export const audioManager = AudioContextManager.getInstance();

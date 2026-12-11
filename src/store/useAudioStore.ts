import { create } from 'zustand';

export type TrackKind = 'radio' | 'music' | 'article';

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  src?: string;
  kind?: TrackKind;
  slug?: string;
  durationSeconds?: number;
}

export interface ArticleTrackInput {
  slug: string;
  title: string;
  src: string;
  durationSeconds: number;
}

function formatTrackDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

interface AudioState {
  currentTrack: Track | null;
  isPlaying: boolean;
  playlist: Track[];
  currentIndex: number;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playbackRate: number;
  audioError: string | null;
  seekVersion: number;
  seekTime: number;
  setPlaylist: (tracks: Track[]) => void;
  playTrack: (track: Track) => void;
  playArticle: (article: ArticleTrackInput) => void;
  pauseTrack: () => void;
  resumeTrack: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setPlaybackRate: (rate: number) => void;
  setAudioError: (error: string | null) => void;
  requestSeek: (time: number) => void;
}

export const useAudioStore = create<AudioState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  playlist: [],
  currentIndex: 0,
  currentTime: 0,
  duration: 0,
  volume: 0.75,
  isMuted: false,
  playbackRate: 1,
  audioError: null,
  seekVersion: 0,
  seekTime: 0,
  setPlaylist: (tracks) => set({ playlist: tracks }),
  playTrack: (track) => {
    const { playlist } = get();
    let trackIndex = playlist.findIndex((t) => t.id === track.id);
    let newPlaylist = playlist;
    if (trackIndex === -1) {
      newPlaylist = [...playlist, track];
      trackIndex = newPlaylist.length - 1;
    }
    set({
      currentTrack: track,
      isPlaying: true,
      playlist: newPlaylist,
      currentIndex: trackIndex,
      currentTime: 0,
      duration: 0,
      audioError: null,
    });
  },
  playArticle: (article) => {
    const safeDuration =
      Number.isFinite(article.durationSeconds) && article.durationSeconds > 0
        ? article.durationSeconds
        : 0;
    const track: Track = {
      id: `article:${article.slug}`,
      title: article.title,
      artist: 'Article Audio',
      duration: formatTrackDuration(safeDuration),
      src: article.src,
      kind: 'article',
      slug: article.slug,
      durationSeconds: safeDuration,
    };
    set({
      currentTrack: track,
      isPlaying: true,
      currentTime: 0,
      duration: safeDuration,
      audioError: null,
    });
  },
  pauseTrack: () => set({ isPlaying: false }),
  resumeTrack: () => set({ isPlaying: true, audioError: null }),
  nextTrack: () => {
    const { playlist, currentIndex } = get();
    if (playlist.length > 0 && currentIndex < playlist.length - 1) {
      const nextIndex = currentIndex + 1;
      set({
        currentIndex: nextIndex,
        currentTrack: playlist[nextIndex],
        isPlaying: true,
        currentTime: 0,
        duration: 0,
        audioError: null,
      });
    }
  },
  prevTrack: () => {
    const { playlist, currentIndex } = get();
    if (playlist.length > 0 && currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      set({
        currentIndex: prevIndex,
        currentTrack: playlist[prevIndex],
        isPlaying: true,
        currentTime: 0,
        duration: 0,
        audioError: null,
      });
    }
  },
  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration }),
  setVolume: (volume) => set({ volume: Math.min(1, Math.max(0, volume)) }),
  setMuted: (muted) => set({ isMuted: muted }),
  setPlaybackRate: (rate) =>
    set({ playbackRate: Number.isFinite(rate) && rate > 0 ? rate : 1 }),
  setAudioError: (error) => set({ audioError: error }),
  requestSeek: (time) =>
    set((state) => ({
      seekVersion: state.seekVersion + 1,
      seekTime: Math.max(0, time),
      currentTime: Math.max(0, time),
    })),
}));

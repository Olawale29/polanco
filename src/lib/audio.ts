/**
 * A single shared <audio> element for every engine recording on the page.
 * Because there is only one element, two recordings can never overlap.
 */
export type EngineAudioStatus = "idle" | "loading" | "playing" | "error";

export interface EngineAudioState {
  status: EngineAudioStatus;
  /** ID of the vehicle whose recording is loaded (or last attempted). */
  vehicleId: string | null;
  muted: boolean;
  /** Playback progress, 0–1. */
  progress: number;
}

type Listener = (state: EngineAudioState) => void;

const DEFAULT_VOLUME = 0.85;

class EngineAudioController {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private state: EngineAudioState = {
    status: "idle",
    vehicleId: null,
    muted: false,
    progress: 0,
  };

  getState(): EngineAudioState {
    return this.state;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private set(patch: Partial<EngineAudioState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l(this.state));
  }

  /** Created lazily, on the first click, so nothing loads before then. */
  private element(): HTMLAudioElement {
    if (this.audio) return this.audio;
    const a = new Audio();
    a.preload = "none";
    a.volume = DEFAULT_VOLUME;
    a.addEventListener("playing", () => this.set({ status: "playing" }));
    a.addEventListener("waiting", () => this.set({ status: "loading" }));
    a.addEventListener("ended", () => this.set({ status: "idle", progress: 1 }));
    a.addEventListener("timeupdate", () => {
      if (a.duration > 0) this.set({ progress: a.currentTime / a.duration });
    });
    a.addEventListener("error", () => {
      if (a.getAttribute("src")) this.set({ status: "error" });
    });
    this.audio = a;
    return a;
  }

  /** Play (or replay from the start) a vehicle's recording. */
  async play(vehicleId: string, src: string): Promise<void> {
    const a = this.element();
    a.pause();
    if (a.getAttribute("src") !== src) {
      a.setAttribute("src", src);
      a.load();
    }
    a.currentTime = 0;
    a.muted = this.state.muted;
    this.set({ status: "loading", vehicleId, progress: 0 });
    try {
      await a.play();
    } catch (err) {
      // An AbortError just means another play/stop call replaced this one.
      if (err instanceof DOMException && err.name === "AbortError") return;
      this.set({ status: "error" });
    }
  }

  stop(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    if (this.state.status !== "idle" && this.state.status !== "error") {
      this.set({ status: "idle", progress: 0 });
    }
  }

  toggleMute(): void {
    const muted = !this.state.muted;
    if (this.audio) this.audio.muted = muted;
    this.set({ muted });
  }

  /** Release the element entirely (e.g. on unmount). */
  dispose(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.removeAttribute("src");
      this.audio.load();
      this.audio = null;
    }
    this.set({ status: "idle", vehicleId: null, progress: 0 });
  }
}

let controller: EngineAudioController | null = null;

export function getEngineAudio(): EngineAudioController {
  if (!controller) controller = new EngineAudioController();
  return controller;
}

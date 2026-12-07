"use client";

import { RotateCcw, Square, Volume2, VolumeX } from "lucide-react";
import type { EngineSound } from "@/types/vehicle";
import { useEngineAudio } from "@/hooks/useEngineAudio";
import { cn } from "@/lib/utils";
import { AudioIndicator } from "./AudioIndicator";

interface Props {
  vehicleId: string;
  vehicleName: string;
  sound: EngineSound;
  /** "light" sits on ivory backgrounds, "dark" on photography or video. */
  tone?: "light" | "dark";
  className?: string;
}

export function EngineSoundButton({ vehicleId, vehicleName, sound, tone = "light", className }: Props) {
  const { status, progress, muted, play, stop, toggleMute } = useEngineAudio(vehicleId, sound);
  const playing = status === "playing";
  const loading = status === "loading";
  const active = playing || loading;

  const label = status === "error"
    ? "Try again"
    : loading
      ? "Starting"
      : playing
        ? "Replay"
        : "Rev engine";

  const recordingNoun = sound.authentic ? "engine recording" : "engine sound";

  return (
    <div className={cn("rev", active && "is-active", tone === "dark" && "rev--dark", className)}>
      <button
        type="button"
        className="rev__main"
        onClick={play}
        aria-label={playing ? `Replay the ${vehicleName} ${recordingNoun}` : `Play the ${vehicleName} ${recordingNoun}`}
      >
        <AudioIndicator active={playing} />
        <span className="rev__label">{label}</span>
        {playing && <RotateCcw aria-hidden="true" className="size-3.5 opacity-60" strokeWidth={1.5} />}
        <span className="rev__progress" style={{ transform: `scaleX(${active ? progress : 0})` }} aria-hidden="true" />
      </button>
      {active && (
        <button type="button" className="rev__icon" onClick={stop} aria-label="Stop engine sound">
          <Square aria-hidden="true" className="size-3" strokeWidth={1.75} />
        </button>
      )}
      <button
        type="button"
        className="rev__icon"
        onClick={toggleMute}
        aria-pressed={muted}
        aria-label={muted ? "Unmute engine sound" : "Mute engine sound"}
      >
        {muted ? (
          <VolumeX aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        ) : (
          <Volume2 aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        )}
      </button>
      {!sound.authentic && (
        <span className="rev__note">Real engine sound, not this exact car</span>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {status === "error" ? "The sound could not be played." : playing ? `Playing ${vehicleName} ${recordingNoun}.` : ""}
      </span>
    </div>
  );
}

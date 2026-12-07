"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { EngineSound } from "@/types/vehicle";
import { getEngineAudio, type EngineAudioState } from "@/lib/audio";

const SERVER_STATE: EngineAudioState = {
  status: "idle",
  vehicleId: null,
  muted: false,
  progress: 0,
};

/** Shared engine-audio state for a given vehicle. */
export function useEngineAudio(vehicleId: string, sound: EngineSound) {
  const ctrl = getEngineAudio();
  const state = useSyncExternalStore(
    (cb) => ctrl.subscribe(cb),
    () => ctrl.getState(),
    () => SERVER_STATE,
  );

  const isThis = state.vehicleId === vehicleId;
  const status = isThis ? state.status : "idle";

  const play = useCallback(() => {
    void ctrl.play(vehicleId, sound.src);
  }, [ctrl, vehicleId, sound]);

  const stop = useCallback(() => ctrl.stop(), [ctrl]);
  const toggleMute = useCallback(() => ctrl.toggleMute(), [ctrl]);

  return {
    status,
    progress: isThis ? state.progress : 0,
    muted: state.muted,
    play,
    stop,
    toggleMute,
  };
}

/** Stop whatever is playing; used when the selected vehicle changes. */
export function stopEngineAudio() {
  getEngineAudio().stop();
}

/** Play a vehicle's recording; used to rev automatically as it takes the runway. */
export function playEngineAudio(vehicleId: string, sound: EngineSound | null) {
  if (sound) void getEngineAudio().play(vehicleId, sound.src);
}

import type { EngineSound } from "@/types/vehicle";

/**
 * Central engine-sound manifest.
 *
 * Keys are vehicle IDs. An authentic entry is a recording of that exact
 * car — currently only the GT3 RS, the one car Polanco has on video with
 * audible engine sound. Every other (non-electric) vehicle is matched to
 * a real recording of the same engine/model family via `engineSoundFor`
 * below — not Polanco's own car, but the correct real engine rather than
 * one generic clip reused everywhere. Electric vehicles (e.g. the AVATR
 * 12) are left out of both maps and get no engine sound at all.
 * See README → "Adding engine sound recordings".
 */
export const audioManifest: Record<string, EngineSound> = {
  gt3rs: {
    src: "/audio/vehicles/porsche-911-gt3-rs.mp3",
    source:
      "Extracted from Polanco's Instagram video 2026-08-25 (DcdNCnvsa-p), 1:00.3–1:10.3: idle followed by two throttle blips.",
    duration: 10,
    authentic: true,
  },
};

/** Real recordings matched by engine/model family — not Polanco's own car. */
const V10_HURACAN: EngineSound = {
  src: "/audio/vehicles/lamborghini-v10-rev.m4a",
  source:
    '"Lambo idle and rev" by cheesepuff (Freesound, CC0) — a real Lamborghini V10 idle and rev, not this specific car.',
  duration: 10,
  authentic: false,
};

const V12_CULLINAN: EngineSound = {
  src: "/audio/vehicles/v12-rev.m4a",
  source:
    '"V12 Engine - Short Rev" by Janosch-JR (Freesound, CC0) — a real V12 engine rev, not this specific car.',
  duration: 3,
  authentic: false,
};

const AMG_V8: EngineSound = {
  src: "/audio/vehicles/amg-v8-rev.m4a",
  source:
    '"S63 AMG V8 Engine Revs" by marcelweiss (Freesound, CC0) — a real Mercedes-AMG biturbo V8 (S63, the same engine family as the G 63 / GLE 63 S), not this specific car.',
  duration: 6,
  authentic: false,
};

const AMG_I4: EngineSound = {
  src: "/audio/vehicles/amg-i4-rev.m4a",
  source:
    '"Mercedes-Benz C43 AMG exhaust rev, slow rear" by jerry.berumen (Freesound, CC BY 4.0) — a real AMG exhaust rev, but the C 43\'s turbo V6, not the CLA 45\'s turbo four, and not this specific car.',
  duration: 10,
  authentic: false,
};

const MERCEDES_I6: EngineSound = {
  src: "/audio/vehicles/mercedes-i6-throttle.m4a",
  source:
    '"1995 Mercedes E320 full throttle pass-by" by douglasbruce (Freesound, CC0) — a real Mercedes inline-six at full throttle, not this specific car.',
  duration: 10,
  authentic: false,
};

const LEXUS: EngineSound = {
  src: "/audio/vehicles/lexus-start-accelerate.m4a",
  source:
    '"Lexus Start Accelerate" by sgcardinal (Freesound, CC0) — a real Lexus starting and accelerating, not this specific car.',
  duration: 10,
  authentic: false,
};

const PERFORMANCE_V6_SUV: EngineSound = {
  src: "/audio/vehicles/performance-v6-rev.m4a",
  source:
    '"Land Rover Sport V6 engine revving" by jerry.berumen (Freesound, CC BY 4.0) — a real performance V6 SUV revving (Range Rover Sport, not Audi), not this specific car.',
  duration: 10,
  authentic: false,
};

const LAND_CRUISER_V6: EngineSound = {
  src: "/audio/vehicles/land-cruiser-v6-pass.m4a",
  source:
    '"Land Cruiser drive past" by geoffvt (Freesound, CC0) — a real Toyota Land Cruiser driving past, not this specific car.',
  duration: 12,
  authentic: false,
};

/** Model-matched sound by vehicle ID. Vehicles left out here and out of `audioManifest` (e.g. EVs) get none. */
const modelMatch: Record<string, EngineSound> = {
  "huracan-green": V10_HURACAN,
  "rr-cullinan": V12_CULLINAN,
  "g63-matte-black": AMG_V8,
  "lexus-lx700h": LEXUS,
  "cla45-yellow": AMG_I4,
  "g-class-brabus-white": AMG_V8,
  "gle63s-coupe-black": AMG_V8,
  "e53-coupe-white": MERCEDES_I6,
  "g63-black-red": AMG_V8,
  "audi-sq5": PERFORMANCE_V6_SUV,
  "gle53-coupe-white": MERCEDES_I6,
  "lc300-vxr": LAND_CRUISER_V6,
  "cla45-grey": AMG_I4,
  "gle53-coupe-black-red": MERCEDES_I6,
  "g63-black": AMG_V8,
  "cla45-white": AMG_I4,
  "gle63s-coupe-black-ii": AMG_V8,
  gle350: MERCEDES_I6,
  "lc300-vxr-twin-turbo": LAND_CRUISER_V6,
  "g63-black-ii": AMG_V8,
  "gle53-coupe-black": MERCEDES_I6,
  // avatr-12 intentionally has no entry: it's electric, so it gets no engine sound.
};

/** The sound for a vehicle: authentic recording, then model match, then none. */
export function engineSoundFor(vehicleId: string): EngineSound | null {
  return audioManifest[vehicleId] ?? modelMatch[vehicleId] ?? null;
}

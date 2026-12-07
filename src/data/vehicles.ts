/**
 * Vehicle manifest for the Polanco runway.
 *
 * Every entry is a real vehicle from Polanco's supplied photography.
 * See references/ASSET_INVENTORY.md for how each identity was confirmed.
 *
 * Rules for editing:
 * - `specs` stays empty unless management supplies verified figures.
 * - `availability` stays null until confirmed.
 * - `engineSound` is an authentic recording of that exact car when one
 *   exists, otherwise a real recording matched to the same engine/model
 *   family, or null for electric vehicles. See `engineSoundFor`.
 */
import type { ImageAsset, Vehicle } from "@/types/vehicle";
import { assetDimensions } from "./assetDimensions";
import { engineSoundFor } from "./audio";

/** Default caption for each shot in Polanco's standard 10-shot sequence. */
const STANDARD_SHOTS: Record<string, string> = {
  "01": "front three-quarter view",
  "02": "steering wheel and instrument display",
  "03": "front seats",
  "04": "rear seats",
  "05": "dashboard from the rear seats",
  "06": "rear-seat console and air vents",
  "07": "dashboard seen through the passenger door",
  "08": "wheel and brake detail",
  "09": "side profile",
  "10": "rear view",
};

interface Definition
  extends Omit<Vehicle, "runway" | "gallery" | "engineSound"> {
  shotOverrides?: Record<string, string>;
  runwayScale?: number;
}

function define(def: Definition): Vehicle {
  const { shotOverrides = {}, runwayScale = 1, ...rest } = def;
  const dims = assetDimensions[def.id];
  if (!dims) throw new Error(`Missing asset dimensions for ${def.id}`);
  const name = `${def.displayName}, ${def.edition.toLowerCase()}`;

  // Sort explicitly: JS orders integer-like keys ("10", "11") before "01".
  const gallery: ImageAsset[] = Object.entries(dims.gallery)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
    ([shot, [width, height]]) => ({
      src: `/images/vehicles/${def.id}/${shot}.webp`,
      width,
      height,
      alt: `${name}: ${shotOverrides[shot] ?? STANDARD_SHOTS[shot] ?? "detail"}`,
    }),
  );

  return {
    ...rest,
    runway: {
      src: `/images/vehicles/${def.id}/runway.webp`,
      width: dims.runway[0],
      height: dims.runway[1],
      alt: `${name}, ${shotOverrides.runway ?? "front three-quarter view"}`,
      scale: runwayScale,
      fromVideo: def.id === "gt3rs",
    },
    gallery,
    engineSound: engineSoundFor(def.id),
  };
}

/** Runway order: alternates colour, body style and make for visual rhythm. */
export const vehicles: Vehicle[] = [
  define({
    id: "huracan-green",
    manufacturer: "Lamborghini",
    model: "Huracán",
    displayName: "Lamborghini Huracán",
    edition: "Green",
    category: "supercar",
    colour: { exterior: "Green", interior: "Green and black" },
    identity: {
      status: "needs-confirmation",
      note: "Make and model are clear from the car. The exact variant is not confirmed.",
    },
    description:
      "Green over green, from the paint to the seats. A fixed rear wing and a carbon diffuser give it a track stance, while the cabin's colour-matched leather keeps it unmistakably Italian.",
    observed: [
      "Green leather seats with black inserts",
      "Fixed rear wing and carbon rear diffuser",
      "Green brake calipers",
      "Black wheels with aero covers",
    ],
    specs: [],
    availability: null,
    shotOverrides: {
      "04": "cockpit and centre console",
      "05": "centre console and start button",
      "06": "dashboard seen through the passenger door",
      "07": "wheel detail",
      "08": "side profile",
      "09": "rear view with wing",
    },
    video: {
      src: "/videos/vehicles/huracan-green.mp4",
      poster: "/images/films/huracan-green-poster.webp",
      label: "Walkaround of the green Lamborghini Huracán in the Polanco showroom",
    },
    source: "Instagram carousel 2026-10-05 (DeGorTTiCpk); video 2026-12-01 (DgakIg_RLY8)",
  }),
  define({
    id: "rr-cullinan",
    manufacturer: "Rolls-Royce",
    model: "Cullinan",
    displayName: "Rolls-Royce Cullinan",
    edition: "Black, orange cabin",
    category: "suv",
    colour: { exterior: "Black", interior: "Orange and black" },
    identity: {
      status: "needs-confirmation",
      note: "Cullinan confirmed from the car. Whether it is a Black Badge is not confirmed.",
    },
    description:
      "A black Cullinan with a cabin that does the talking: bright orange leather, a starlit headliner and orange calipers behind the wheels. Quiet outside, theatrical within.",
    observed: [
      "Orange leather with black contrast",
      "Starlight headliner",
      "Orange brake calipers",
      "Rear-seat climate console",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-01 (DcvvhdNCOUY)",
  }),
  define({
    id: "g63-matte-black",
    manufacturer: "Mercedes-AMG",
    model: "G 63",
    displayName: "Mercedes-AMG G 63",
    edition: "Matte black",
    category: "suv",
    colour: { exterior: "Matte black", interior: "Red" },
    identity: { status: "confirmed" },
    description:
      "Matte black over deep red leather. The G 63's upright lines look sharper in a satin finish, and the red calipers echo the cabin.",
    observed: [
      "Matte black finish",
      "Red quilted leather",
      "Carbon-trimmed steering wheel",
      "Red brake calipers",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-10-03 (DeCSd8eiFin)",
  }),
  define({
    id: "gt3rs",
    manufacturer: "Porsche",
    model: "911 GT3 RS",
    displayName: "Porsche 911 GT3 RS",
    edition: "Grey, red wheels",
    category: "supercar",
    colour: { exterior: "Grey with red wheels" },
    identity: {
      status: "confirmed",
      note: "Identified from the GT3 RS door script and RS key fob in Polanco's video.",
    },
    description:
      "The one you can hear. A grey GT3 RS on red wheels, with a carbon bonnet and a swan-neck wing. Press Rev Engine for the real recording from the showroom floor.",
    observed: [
      "Carbon bonnet with vents",
      "Swan-neck rear wing with Manthey lettering",
      "Red wheels",
      "GT3 RS door script",
    ],
    specs: [],
    availability: null,
    runwayScale: 0.62,
    shotOverrides: { runway: "head-on view, taken from a showroom video" },
    video: {
      src: "/videos/vehicles/gt3rs.mp4",
      poster: "/images/films/gt3rs-poster.webp",
      label: "The Porsche 911 GT3 RS being started and revved in the Polanco showroom",
    },
    source: "Instagram video 2026-08-25 (DcdNCnvsa-p)",
  }),
  define({
    id: "lexus-lx700h",
    manufacturer: "Lexus",
    model: "LX 700h",
    displayName: "Lexus LX 700h",
    edition: "Black, saddle cabin",
    category: "suv",
    colour: { exterior: "Black", interior: "Saddle tan" },
    identity: { status: "confirmed" },
    description:
      "A black LX 700h with a saddle-tan cabin that feels more lounge than SUV: quilted leather, rear screens and a wood-rimmed wheel.",
    observed: [
      "Quilted saddle-tan leather",
      "Wood and leather steering wheel",
      "Rear-seat entertainment screens",
      "LX 700h badge",
    ],
    specs: [],
    availability: null,
    shotOverrides: {
      "06": "dashboard seen through the passenger door",
      "07": "wheel detail",
      "08": "side profile",
      "09": "open tailgate",
      "10": "rear view",
    },
    source: "Instagram carousel 2026-08-19 (DcN-IrCCI7B)",
  }),
  define({
    id: "cla45-yellow",
    manufacturer: "Mercedes-AMG",
    model: "CLA 45",
    displayName: "Mercedes-AMG CLA 45",
    edition: "Yellow",
    category: "saloon-coupe",
    colour: { exterior: "Yellow", interior: "Black with red stitching" },
    identity: {
      status: "confirmed",
      note: "CLA 45 badge confirmed. Whether it is an S model is not confirmed.",
    },
    description:
      "The brightest thing on the floor. A yellow CLA 45 with a Panamericana grille, black wheels and microfibre sports seats stitched in red.",
    observed: [
      "Panamericana grille",
      "Microfibre and leather sports seats",
      "Red contrast stitching",
      "CLA 45 badge",
    ],
    specs: [],
    availability: null,
    shotOverrides: {
      "05": "centre air vents and display",
      "06": "dashboard seen through the passenger door",
      "07": "rear-seat air vents",
      "08": "wheel detail",
      "09": "side profile",
      "10": "CLA 45 badge",
    },
    source: "Instagram carousel 2026-10-12 (DeZBwZgCLy6)",
  }),
  define({
    id: "g-class-brabus-white",
    manufacturer: "Mercedes-AMG",
    model: "G-Class, Brabus styling",
    displayName: "Mercedes-AMG G-Class by Brabus",
    edition: "White",
    category: "suv",
    colour: { exterior: "White", interior: "Red and black" },
    identity: {
      status: "needs-confirmation",
      note: "Brabus badging is visible. Whether this is a full Brabus conversion is not confirmed.",
    },
    description:
      "White with a black bonnet, black wheels and a roof light bar, and Brabus lettering from the spare-wheel cover to the grab handle. Red leather inside, still wrapped.",
    observed: [
      "Brabus badging on spare wheel and grab handle",
      "Black bonnet and roof light bar",
      "Red quilted leather",
      "Black multi-spoke wheels",
    ],
    specs: [],
    availability: null,
    shotOverrides: {
      "06": "dashboard seen through the passenger door",
      "07": "rear-seat air vents",
      "09": "side profile",
      "10": "rear view with Brabus spare-wheel cover",
      "11": "Brabus grab handle",
    },
    source: "Instagram carousel 2026-09-28 (Dd1j1CeiFbB)",
  }),
  define({
    id: "gle63s-coupe-black",
    manufacturer: "Mercedes-AMG",
    model: "GLE 63 S Coupé",
    displayName: "Mercedes-AMG GLE 63 S Coupé",
    edition: "Black",
    category: "coupe-suv",
    colour: { exterior: "Black", interior: "Black" },
    identity: { status: "confirmed" },
    description:
      "All black, apart from the red calipers. The GLE 63 S Coupé pairs a sloping roofline with diamond-quilted leather and a microfibre wheel.",
    observed: [
      "Diamond-quilted black leather",
      "Microfibre steering wheel",
      "Red brake calipers",
      "Quad exhaust outlets",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-04 (Dc3QW3PCBAd)",
  }),
  define({
    id: "e53-coupe-white",
    manufacturer: "Mercedes-AMG",
    model: "E 53 Coupé",
    displayName: "Mercedes-AMG E 53 Coupé",
    edition: "White",
    category: "saloon-coupe",
    colour: { exterior: "White", interior: "Black" },
    identity: { status: "confirmed" },
    description:
      "A pillarless white coupé with a long, clean side, two-tone wheels and a calm black cabin lit by ambient light.",
    observed: [
      "Pillarless coupé side windows",
      "Two-tone multi-spoke wheels",
      "Ambient interior lighting",
      "E 53 badge",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-03 (Dc0gAPviFAp)",
  }),
  define({
    id: "avatr-12",
    manufacturer: "AVATR",
    model: "12",
    displayName: "AVATR 12",
    edition: "Black, red cabin",
    category: "saloon-coupe",
    colour: { exterior: "Black", interior: "Red" },
    identity: { status: "confirmed" },
    description:
      "The newcomer. An electric grand tourer in gloss black with a full red cabin, a yoke-style wheel and a screen that spans the dashboard.",
    observed: [
      "Full red leather cabin",
      "Yoke-style steering wheel",
      "Wide dashboard display",
      "Multi-spoke wheels with red calipers",
    ],
    specs: [],
    availability: null,
    shotOverrides: {
      "06": "rear armrest",
      "07": "wheel detail",
      "08": "side profile",
      "09": "rear view",
      "10": "AVATR script on the body",
    },
    source: "Instagram carousel 2026-12-02 (DgcNcDFCFGn)",
  }),
  define({
    id: "g63-black-red",
    manufacturer: "Mercedes-AMG",
    model: "G 63",
    displayName: "Mercedes-AMG G 63",
    edition: "Black, red cabin",
    category: "suv",
    colour: { exterior: "Black", interior: "Red and black" },
    identity: { status: "confirmed" },
    description:
      "Gloss black with a two-tone cabin: bright red quilted panels framed in black, and a carbon-trimmed wheel.",
    observed: [
      "Red and black quilted leather",
      "Carbon-trimmed steering wheel",
      "Black multi-spoke wheels",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-10-06 (DeJWKUPiE22)",
  }),
  define({
    id: "audi-sq5",
    manufacturer: "Audi",
    model: "SQ5",
    displayName: "Audi SQ5",
    edition: "Grey, red cabin",
    category: "suv",
    colour: { exterior: "Grey", interior: "Red" },
    identity: { status: "confirmed" },
    description:
      "Flat grey paint, multi-spoke silver wheels and a cabin finished in diamond-stitched red leather.",
    observed: [
      "Diamond-stitched red leather",
      "Red brake calipers",
      "Panoramic roof",
      "SQ5 badge",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-10 (DdGpc6gCDhc)",
  }),
  define({
    id: "gle53-coupe-white",
    manufacturer: "Mercedes-AMG",
    model: "GLE 53 Coupé",
    displayName: "Mercedes-AMG GLE 53 Coupé",
    edition: "White",
    category: "coupe-suv",
    colour: { exterior: "White", interior: "Red and black" },
    identity: { status: "confirmed" },
    description:
      "White outside, red and black inside, with a Panamericana grille and five-spoke silver wheels.",
    observed: [
      "Red and black sports seats",
      "Panamericana grille",
      "Running boards",
      "GLE 53 badge",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-08 (DdBdfWqCDfe)",
  }),
  define({
    id: "lc300-vxr",
    manufacturer: "Toyota",
    model: "Land Cruiser VX.R",
    displayName: "Toyota Land Cruiser VX.R",
    edition: "Black, burgundy cabin",
    category: "suv",
    colour: { exterior: "Black", interior: "Burgundy and black" },
    identity: { status: "confirmed" },
    description:
      "The current Land Cruiser in black, with burgundy upholstery, rear-seat screens and polished multi-spoke wheels.",
    observed: [
      "Burgundy and black upholstery",
      "Rear-seat entertainment screens",
      "Sunroof",
      "VX.R badge",
    ],
    specs: [],
    availability: null,
    shotOverrides: {
      "05": "rear-seat screens",
      "06": "dashboard from the rear seats",
    },
    source: "Instagram carousel 2026-11-06 (DfZSeEXCNwt)",
  }),
  define({
    id: "cla45-grey",
    manufacturer: "Mercedes-AMG",
    model: "CLA 45",
    displayName: "Mercedes-AMG CLA 45",
    edition: "Matte grey",
    category: "saloon-coupe",
    colour: { exterior: "Matte grey", interior: "Black with red accents" },
    identity: {
      status: "confirmed",
      note: "CLA 45 badge confirmed. Whether it is an S model is not confirmed.",
    },
    description:
      "Matte grey with black wheels and red calipers. A compact four-door with a serious stance, and red seatbelts to match.",
    observed: [
      "Matte grey finish",
      "Red seatbelts and stitching",
      "Red brake calipers",
      "CLA 45 badge",
    ],
    specs: [],
    availability: null,
    lookbookIndex: 0,
    shotOverrides: { "09": "rear view with CLA 45 badge" },
    source: "Instagram carousel 2026-09-07 (Dc-2ocHCB0j)",
  }),
  define({
    id: "gle53-coupe-black-red",
    manufacturer: "Mercedes-AMG",
    model: "GLE 53 Coupé",
    displayName: "Mercedes-AMG GLE 53 Coupé",
    edition: "Black, red cabin",
    category: "coupe-suv",
    colour: { exterior: "Black", interior: "Red and black" },
    identity: { status: "confirmed" },
    description:
      "Gloss black with blacked-out wheels and a cabin in red and black sports leather.",
    observed: [
      "Red and black sports seats",
      "Black wheels",
      "Panamericana grille",
      "GLE 53 badge",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-02 (Dcx3AH6CBXq)",
  }),
  define({
    id: "g63-black",
    manufacturer: "Mercedes-AMG",
    model: "G 63",
    displayName: "Mercedes-AMG G 63",
    edition: "Black",
    category: "suv",
    colour: { exterior: "Black", interior: "Black" },
    identity: { status: "confirmed" },
    description:
      "Black on black, from the paint to the leather. The newest G 63 steering wheel and a V8 Biturbo badge on the wing.",
    observed: [
      "Black leather throughout",
      "V8 Biturbo wing badge",
      "Rear-seat screens",
      "Black multi-spoke wheels",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-08-18 (DcLYXekiLk1)",
  }),
  define({
    id: "cla45-white",
    manufacturer: "Mercedes-AMG",
    model: "CLA 45",
    displayName: "Mercedes-AMG CLA 45",
    edition: "White",
    category: "saloon-coupe",
    colour: { exterior: "White", interior: "Red and black" },
    identity: {
      status: "confirmed",
      note: "CLA 45 badge confirmed. Whether it is an S model is not confirmed.",
    },
    description:
      "White with a rear spoiler, quad exhausts and red calipers, with red and black sports seats to match.",
    observed: [
      "Red and black sports seats",
      "Rear spoiler",
      "Quad exhaust outlets",
      "Red brake calipers",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-11 (DdJIJgpiH-O)",
  }),
  define({
    id: "gle63s-coupe-black-ii",
    manufacturer: "Mercedes-AMG",
    model: "GLE 63 S Coupé",
    displayName: "Mercedes-AMG GLE 63 S Coupé",
    edition: "Black, red-lined wheels",
    category: "coupe-suv",
    colour: { exterior: "Black", interior: "Black with red trim" },
    identity: { status: "confirmed" },
    description:
      "A second GLE 63 S Coupé, with gloss black wheels pinstriped in red and a carbon-trimmed wheel.",
    observed: [
      "Black wheels with red pinstripe",
      "Red brake calipers",
      "Carbon-trimmed steering wheel",
      "Quilted black leather",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-09-09 (DdDwqGJlWuG)",
  }),
  define({
    id: "gle350",
    manufacturer: "Mercedes-Benz",
    model: "GLE 350 4MATIC",
    displayName: "Mercedes-Benz GLE 350",
    edition: "Black",
    category: "suv",
    colour: { exterior: "Black", interior: "Black" },
    identity: { status: "confirmed" },
    description:
      "The understated choice: a black GLE with AMG-style wheels, roof rails and ambient lighting inside.",
    observed: [
      "Black leather",
      "Ambient interior lighting",
      "Roof rails",
      "GLE 350 and 4MATIC badges",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-08-31 (Dcs4AR3CIA5)",
  }),
  define({
    id: "lc300-vxr-twin-turbo",
    manufacturer: "Toyota",
    model: "Land Cruiser VX.R",
    displayName: "Toyota Land Cruiser VX.R",
    edition: "Black, chrome wheels",
    category: "suv",
    colour: { exterior: "Black", interior: "Burgundy" },
    identity: { status: "confirmed" },
    description:
      "A second black VX.R, on chrome wheels with Twin Turbo badging, and seats still in their wrapping.",
    observed: [
      "Twin Turbo and VX.R badges",
      "Chrome multi-spoke wheels",
      "Burgundy upholstery, still wrapped",
      "Rear-seat screens",
    ],
    specs: [],
    availability: null,
    shotOverrides: {
      "05": "dashboard from the rear seats",
      "06": "rear-seat screens",
      "07": "wheel detail",
      "08": "side profile",
      "09": "rear view",
    },
    source: "Instagram carousel 2026-11-09 (Dfg8NsuiIWp)",
  }),
  define({
    id: "g63-black-ii",
    manufacturer: "Mercedes-AMG",
    model: "G 63",
    displayName: "Mercedes-AMG G 63",
    edition: "Black, satin wheels",
    category: "suv",
    colour: { exterior: "Black", interior: "Black" },
    identity: { status: "confirmed" },
    description:
      "Another black G 63, on satin black wheels with a polished lip and a black leather cabin.",
    observed: [
      "Satin black wheels with polished lip",
      "Black leather",
      "Front guard bar",
    ],
    specs: [],
    availability: null,
    shotOverrides: { "08": "side profile", "09": "wheel detail" },
    source: "Instagram carousel 2026-11-13 (DfrXHIViD8h)",
  }),
  define({
    id: "gle53-coupe-black",
    manufacturer: "Mercedes-AMG",
    model: "GLE 53 Coupé",
    displayName: "Mercedes-AMG GLE 53 Coupé",
    edition: "Black",
    category: "coupe-suv",
    colour: { exterior: "Black", interior: "Black with red stitching" },
    identity: { status: "confirmed" },
    description:
      "Black with red calipers and red stitching, and a flat-bottomed AMG wheel.",
    observed: [
      "Red brake calipers",
      "Red contrast stitching",
      "Flat-bottomed AMG steering wheel",
      "GLE 53 badge",
    ],
    specs: [],
    availability: null,
    source: "Instagram carousel 2026-08-24 (DcaseWHCOTH)",
  }),
];

export function getVehicle(id: string): Vehicle | undefined {
  return vehicles.find((v) => v.id === id);
}

export function enquiryName(v: Pick<Vehicle, "displayName" | "edition">): string {
  return `${v.displayName} (${v.edition})`;
}

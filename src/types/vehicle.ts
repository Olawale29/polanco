export type CategoryId = "suv" | "coupe-suv" | "saloon-coupe" | "supercar";

export interface Category {
  id: CategoryId;
  label: string;
  /** Short line used under the category selector. */
  blurb: string;
}

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface RunwayImage extends ImageAsset {
  /**
   * Relative presentation scale on the runway. 1 = a full side/three-quarter
   * view. Lower values are used for views that would otherwise look
   * oversized (e.g. a head-on shot).
   */
  scale: number;
  /** True when the cut-out comes from a video frame rather than a studio photo. */
  fromVideo?: boolean;
}

export interface VideoAsset {
  src: string;
  poster: string;
  /** Short description for screen readers. */
  label: string;
}

export interface EngineSound {
  src: string;
  /** Where the recording came from, kept for provenance. */
  source: string;
  /** Approximate playback length in seconds (for UI only). */
  duration: number;
  /** True only for an authentic recording of this exact vehicle. */
  authentic: boolean;
}

export interface Spec {
  label: string;
  value: string;
}

export type IdentityStatus = "confirmed" | "needs-confirmation";

export interface Vehicle {
  id: string;
  manufacturer: string;
  model: string;
  /** Name used in headings, e.g. "Mercedes-AMG G 63". */
  displayName: string;
  /** Short qualifier that tells similar cars apart, e.g. "Matte black". */
  edition: string;
  category: CategoryId;
  colour: {
    exterior: string;
    interior?: string;
  };
  identity: {
    status: IdentityStatus;
    note?: string;
  };
  description: string;
  /** Details visible in the supplied photography (badges, trim, finishes). */
  observed: string[];
  /** Technical specifications. Only filled with verified information. */
  specs: Spec[];
  /** Availability is not confirmed for any vehicle in this demo. */
  availability: null | "available" | "reserved" | "sold";
  runway: RunwayImage;
  gallery: ImageAsset[];
  /** Image used in the lookbook; defaults to the first gallery image. */
  lookbookIndex?: number;
  video?: VideoAsset;
  engineSound: EngineSound | null;
  source: string;
}

export interface Film {
  id: string;
  manufacturer: string;
  model: string;
  displayName: string;
  colour: string;
  identity: { status: IdentityStatus; note?: string };
  video: VideoAsset;
  /** When the film belongs to a runway vehicle, link back to it. */
  vehicleId?: string;
  engineSound: EngineSound | null;
  source: string;
}

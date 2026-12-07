"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  registered = true;
}
registerGsap();

export { gsap, ScrollTrigger, useGSAP };

export const EASE = "power3.inOut";
export const RUNWAY_DURATION = 0.95;

/** Slots rendered beyond the leading car, and behind the last visible one. */
export const RUNWAY_AHEAD = 7;
export const RUNWAY_BEHIND = 2;

export interface SlotStyle {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

/**
 * Where a car sits on the desktop runway.
 *
 * Slot 0 is the featured car. Positive slots queue behind it to the left,
 * smaller and fainter, like a procession walking towards the audience.
 * Negative slots have already "driven off" to the right.
 *
 * Returns the translate for the car's top-left corner, given the car's
 * rendered width (`w`) and height (`h`) at scale 1.
 */
export function runwaySlot(
  slot: number,
  stage: { width: number; height: number },
  car: { w: number; h: number },
): SlotStyle {
  const { width: W, height: H } = stage;
  const s = Math.max(-1, Math.min(slot, RUNWAY_AHEAD));

  // Featured car
  const hero = { cx: 0.635 * W, base: 0.855 * H };

  if (s <= -1) {
    return place(W * 1.18, hero.base + H * 0.02, 1.08, 0, 40);
  }
  if (s === 0) {
    return place(hero.cx, hero.base, 1, 1, 50);
  }

  const scales = [0.34, 0.262, 0.2, 0.155, 0.12, 0.092, 0.07];
  const centres = [0.3, 0.212, 0.146, 0.096, 0.058, 0.03, 0.008];
  const bases = [0.852, 0.846, 0.84, 0.835, 0.831, 0.828, 0.825];
  const opac = [1, 0.95, 0.85, 0.68, 0.48, 0.28, 0];
  const i = s - 1;
  return place(W * centres[i], H * bases[i], scales[i], opac[i], 40 - s);

  function place(cx: number, base: number, scale: number, opacity: number, zIndex: number): SlotStyle {
    // transform-origin is bottom-centre, so scaling keeps the wheels on the floor.
    return { x: cx - car.w / 2, y: base - car.h, scale, opacity, zIndex };
  }
}

/** Width of the featured car at scale 1, before per-vehicle adjustment. */
export function heroWidth(stage: { width: number; height: number }): number {
  return Math.min(stage.width * 0.5, stage.height * 1.02, 1080);
}

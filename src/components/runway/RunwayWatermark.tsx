"use client";

import { useRef } from "react";
import { useRunway } from "@/hooks/useRunway";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/animations";

/** Oversized model name set behind the featured car, like a magazine cover line. */
export function RunwayWatermark() {
  const { active, direction } = useRunway();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const text = active.model.replace(/\s*Coupé$/, "");
  const size = `min(17vw, ${Math.round(150 / Math.max(text.length, 5))}vw)`;

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(
        "[data-wm]",
        { xPercent: direction * 6, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.1, ease: "power3.out", delay: 0.15 },
      );
    },
    { dependencies: [active.id], scope: ref, revertOnUpdate: true },
  );

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[19%] select-none overflow-hidden">
      <p
        data-wm
        className="font-display whitespace-nowrap pr-[2vw] text-right leading-none tracking-[-0.03em] text-bone"
        style={{ fontSize: size }}
      >
        {text}
      </p>
    </div>
  );
}

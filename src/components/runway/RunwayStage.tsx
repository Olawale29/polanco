"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRunway } from "@/hooks/useRunway";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import {
  EASE,
  RUNWAY_AHEAD,
  RUNWAY_BEHIND,
  RUNWAY_DURATION,
  gsap,
  heroWidth,
  runwaySlot,
  useGSAP,
} from "@/lib/animations";
import { RunwayVehicle } from "./RunwayVehicle";

/**
 * Desktop runway: the featured car on the right, the rest of the collection
 * queueing behind it to the left.
 */
export function RunwayStage() {
  const { list, activeIndex, direction, select, openDetails, next, prev, setAutoplayPaused } = useRunway();
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const cars = useRef(new Map<string, HTMLDivElement>());
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width: Math.round(width), height: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const base = size.width ? heroWidth(size) : 0;
  const visible = list
    .map((vehicle, index) => ({ vehicle, slot: index - activeIndex }))
    .filter(({ slot }) => slot >= -RUNWAY_BEHIND && slot <= RUNWAY_AHEAD);

  useGSAP(
    () => {
      if (!size.width) return;
      for (const { vehicle, slot } of visible) {
        const el = cars.current.get(vehicle.id);
        if (!el) continue;
        const w = base * vehicle.runway.scale;
        const h = (w * vehicle.runway.height) / vehicle.runway.width;
        const to = runwaySlot(slot, size, { w, h });
        el.style.zIndex = String(to.zIndex);

        if (!el.dataset.placed) {
          // New on stage: start one slot "behind" its target and fade in.
          const from = runwaySlot(slot + direction, size, { w, h });
          gsap.set(el, { x: from.x, y: from.y, scale: from.scale, opacity: 0 });
          el.dataset.placed = "1";
        }

        gsap.to(el, {
          x: to.x,
          y: to.y,
          scale: to.scale,
          opacity: to.opacity,
          duration: reduced ? 0.25 : RUNWAY_DURATION,
          ease: reduced ? "none" : EASE,
          // The queue ripples forward, nearest car first.
          delay: reduced ? 0 : Math.max(0, slot) * 0.035,
          overwrite: "auto",
        });
      }
    },
    { dependencies: [activeIndex, list, size.width, size.height, reduced], scope: stageRef },
  );

  // Horizontal trackpad swipes move through the runway (vertical scroll is untouched).
  const wheelLock = useRef(0);
  const onWheel = useCallback(
    (e: React.WheelEvent) => {
      if (Math.abs(e.deltaX) < 24 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
      const now = performance.now();
      if (now - wheelLock.current < 750) return;
      wheelLock.current = now;
      if (e.deltaX > 0) next();
      else prev();
    },
    [next, prev],
  );

  return (
    <div
      ref={stageRef}
      className="absolute inset-0"
      onWheel={onWheel}
      onPointerEnter={() => setAutoplayPaused(true)}
      onPointerLeave={() => setAutoplayPaused(false)}
    >
      {base > 0 &&
        visible.map(({ vehicle, slot }) => (
          <RunwayVehicle
            key={vehicle.id}
            vehicle={vehicle}
            slot={slot}
            width={base * vehicle.runway.scale}
            eager={slot >= 0 && slot <= 2}
            onActivate={() => (slot === 0 ? openDetails(vehicle.id) : select(vehicle.id))}
            ref={(el) => {
              if (el) cars.current.set(vehicle.id, el);
              else cars.current.delete(vehicle.id);
            }}
          />
        ))}
    </div>
  );
}

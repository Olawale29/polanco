"use client";

import { useEffect, useRef, useState } from "react";
import { useRunway } from "@/hooks/useRunway";
import { useIsDesktopRunway } from "@/hooks/useMediaQuery";
import { vehicles } from "@/data/vehicles";
import { VehicleInformation } from "@/components/vehicle/VehicleInformation";
import { RunwayStage } from "./RunwayStage";
import { RunwayWatermark } from "./RunwayWatermark";
import { RunwayControls } from "./RunwayControls";
import { MobileRunway } from "./MobileRunway";

const STANDFIRST = `${vehicles.length} cars from the Polanco floor in Lagos. Choose one to look closer, hear it, or ask about it.`;

function Intro({ className, withStandfirst }: { className?: string; withStandfirst?: boolean }) {
  return (
    <div className={className}>
      <p className="eyebrow text-muted">The art of automotive excellence</p>
      <h1 className="font-display mt-4 text-[clamp(2.5rem,4vw,4.4rem)] leading-[0.94] tracking-[-0.02em]">
        Driven by
        <br />
        <em className="italic">distinction.</em>
      </h1>
      {withStandfirst && (
        <p className="mt-5 max-w-[34ch] text-[0.9375rem] leading-relaxed text-ink-soft">{STANDFIRST}</p>
      )}
    </div>
  );
}

export function AutomotiveRunway() {
  const isDesktop = useIsDesktopRunway();
  const { active, activeIndex, list, openDetails, next, prev, detailsId } = useRunway();
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  // Arrow keys move through the runway while it is on screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.45), {
      threshold: [0, 0.45, 1],
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || detailsId) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, detailsId, next, prev]);

  return (
    <section
      id="runway"
      ref={section}
      aria-label="Automotive runway"
      className="grain relative scroll-mt-0 overflow-hidden"
    >
      <p className="sr-only" aria-live="polite">
        Now showing {activeIndex + 1} of {list.length}: {active.displayName}, {active.edition}.
      </p>

      {isDesktop ? (
        <div className="runway-floor relative h-[100svh] min-h-[600px] w-full">
          <RunwayWatermark />
          <RunwayStage />

          {/* Floor line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[85.5%] h-px bg-gradient-to-r from-transparent via-line to-transparent"
          />

          <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-[1680px] flex-col px-[clamp(1.25rem,3vw,3rem)] pb-5 pt-[clamp(5.5rem,11vh,7.5rem)]">
            <div className="flex items-start justify-between gap-10">
              <Intro className="pointer-events-auto relative z-[55] max-w-[34vw]" />
              <p className="pointer-events-auto relative z-[55] mt-1 max-w-[30ch] text-right text-sm leading-relaxed text-ink-soft">
                {STANDFIRST}
              </p>
            </div>
            <VehicleInformation
              vehicle={active}
              index={activeIndex}
              total={list.length}
              onDetails={() => openDetails(active.id)}
              className="pointer-events-auto relative z-[55] mt-[clamp(1.25rem,4.5vh,3rem)] max-w-[36vw]"
            />
            <div className="pointer-events-auto relative z-[60] mt-auto">
              <RunwayControls />
            </div>
          </div>
        </div>
      ) : (
        <div className="relative pt-[5.5rem]">
          <Intro className="px-5 pb-6" withStandfirst />
          <MobileRunway />
        </div>
      )}
    </section>
  );
}

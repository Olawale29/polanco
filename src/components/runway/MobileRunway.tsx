"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRunway } from "@/hooks/useRunway";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { pad } from "@/lib/utils";
import { VehicleInformation } from "@/components/vehicle/VehicleInformation";
import { CategorySelector } from "./CategorySelector";
import { VehicleSelector } from "./VehicleSelector";

/**
 * Touch layout: a native swipe strip with scroll snapping instead of the
 * desktop procession. The featured car is whichever slide is centred.
 */
export function MobileRunway() {
  const { list, activeIndex, active, select, next, prev, openDetails, setAutoplayPaused } = useRunway();
  const reduced = useReducedMotion();
  const strip = useRef<HTMLDivElement>(null);
  const settling = useRef(false);
  const raf = useRef(0);

  // Keep the strip in sync when the selection changes from a button or filter.
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const target = el.children[activeIndex] as HTMLElement | undefined;
    if (!target) return;
    const left = target.offsetLeft - (el.clientWidth - target.clientWidth) / 2;
    if (Math.abs(el.scrollLeft - left) < 4) return;
    settling.current = true;
    el.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    const t = window.setTimeout(() => (settling.current = false), 600);
    return () => window.clearTimeout(t);
  }, [activeIndex, list, reduced]);

  // Swiping selects the centred car.
  const onScroll = () => {
    if (settling.current) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = strip.current;
      if (!el) return;
      const centre = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const c = child as HTMLElement;
        const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - centre);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (list[best] && best !== activeIndex) select(list[best].id);
    });
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <div className="relative flex flex-col">
      <div className="px-5">
        <CategorySelector className="-mx-1 px-1" />
      </div>

      <div className="relative mt-1">
        <div
          ref={strip}
          onScroll={onScroll}
          onTouchStart={() => setAutoplayPaused(true)}
          onTouchEnd={() => setAutoplayPaused(false)}
          onTouchCancel={() => setAutoplayPaused(false)}
          onPointerEnter={() => setAutoplayPaused(true)}
          onPointerLeave={() => setAutoplayPaused(false)}
          className="snap-x-strip flex overflow-x-auto px-[7vw] pb-6 pt-4"
          aria-roledescription="carousel"
          aria-label="Vehicle runway"
        >
          {list.map((v, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={v.id}
                className="relative flex w-[86vw] shrink-0 items-end justify-center px-[2vw]"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${list.length}: ${v.displayName}, ${v.edition}`}
              >
                <button
                  type="button"
                  onClick={() => (isActive ? openDetails(v.id) : select(v.id))}
                  tabIndex={isActive ? 0 : -1}
                  className="relative block w-full transition-[opacity,transform] duration-500"
                  style={{
                    opacity: isActive ? 1 : 0.4,
                    transform: `scale(${isActive ? 1 : 0.86})`,
                    maxWidth: `${Math.round(100 * v.runway.scale)}%`,
                    margin: "0 auto",
                  }}
                  aria-label={isActive ? `View details: ${v.displayName}, ${v.edition}` : undefined}
                >
                  <span className="car-shadow" aria-hidden="true" />
                  <Image
                    src={v.runway.src}
                    alt={isActive ? v.runway.alt : ""}
                    width={v.runway.width}
                    height={v.runway.height}
                    sizes="86vw"
                    loading={Math.abs(i - activeIndex) <= 1 ? "eager" : "lazy"}
                    className="relative h-auto w-full"
                  />
                </button>
              </div>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-x-5 bottom-3 h-px bg-line" aria-hidden="true" />
      </div>

      <div className="flex items-center justify-between px-5 pt-1">
        <span className="tabular label">
          {pad(activeIndex + 1)}
          <span className="mx-1.5 text-silver">/</span>
          <span className="text-muted">{pad(list.length)}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <VehicleSelector placement="down" />
          <button type="button" className="btn-round" onClick={prev} disabled={activeIndex === 0} aria-label="Previous vehicle">
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            className="btn-round"
            onClick={next}
            disabled={activeIndex === list.length - 1}
            aria-label="Next vehicle"
          >
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      <VehicleInformation
        vehicle={active}
        index={activeIndex}
        total={list.length}
        onDetails={() => openDetails(active.id)}
        className="px-5 pb-14 pt-6"
        compact
      />
    </div>
  );
}

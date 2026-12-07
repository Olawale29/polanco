"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRunway } from "@/hooks/useRunway";
import { CategorySelector } from "./CategorySelector";
import { RunwayProgress } from "./RunwayProgress";
import { VehicleSelector } from "./VehicleSelector";

/** Bottom bar of the desktop runway. */
export function RunwayControls() {
  const { list, activeIndex, active, next, prev } = useRunway();

  return (
    <div className="flex items-center justify-between gap-6 border-t border-line/80 pt-3">
      <div className="flex min-w-0 items-center gap-6">
        <RunwayProgress index={activeIndex} total={list.length} />
        <span className="hidden truncate text-xs text-muted 2xl:block">
          {active.displayName} · {active.edition}
        </span>
      </div>

      <CategorySelector className="justify-center" />

      <div className="flex items-center gap-2">
        <VehicleSelector />
        <button
          type="button"
          className="btn-round"
          onClick={prev}
          disabled={activeIndex === 0}
          aria-label="Previous vehicle"
        >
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
  );
}

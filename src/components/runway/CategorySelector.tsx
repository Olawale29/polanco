"use client";

import { categories } from "@/data/categories";
import { vehicles } from "@/data/vehicles";
import { useRunway, type CategoryFilter } from "@/hooks/useRunway";
import { cn } from "@/lib/utils";

const counts = new Map<CategoryFilter, number>([
  ["all", vehicles.length],
  ...categories.map((c) => [c.id, vehicles.filter((v) => v.category === c.id).length] as const),
]);

/** Collection selector, styled like a fashion-week line-up rather than a filter panel. */
export function CategorySelector({ className }: { className?: string }) {
  const { filter, setFilter } = useRunway();
  const options: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "All" },
    ...categories.map((c) => ({ id: c.id as CategoryFilter, label: c.label })),
  ];

  return (
    <div
      id="runway-categories"
      role="group"
      aria-label="Filter the collection by category"
      className={cn("no-scrollbar flex items-center gap-x-5 overflow-x-auto scroll-mt-24", className)}
    >
      {options.map((o) => {
        const active = filter === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => setFilter(o.id)}
            className={cn(
              "label link-line shrink-0 py-3 transition-colors duration-300",
              active ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {o.label}
            <sup className="tabular ml-1 align-super text-[0.6rem] tracking-normal text-silver">
              {counts.get(o.id)}
            </sup>
          </button>
        );
      })}
    </div>
  );
}

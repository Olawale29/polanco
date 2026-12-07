import { pad } from "@/lib/utils";

/** "04 / 23" with a hairline progress bar. */
export function RunwayProgress({ index, total }: { index: number; total: number }) {
  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className="tabular label text-ink">
        {pad(index + 1)}
        <span className="mx-1.5 text-silver">/</span>
        <span className="text-muted">{pad(total)}</span>
      </span>
      <span className="relative hidden h-px w-24 bg-line xl:block">
        <span
          className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-700 ease-[var(--ease-editorial)]"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </span>
    </div>
  );
}

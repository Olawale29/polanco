"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LayoutGrid, X } from "lucide-react";
import { useRunway } from "@/hooks/useRunway";
import { cn, pad } from "@/lib/utils";

/**
 * "Index" panel: every car in the current line-up, numbered, so a visitor
 * can jump straight to one.
 */
export function VehicleSelector({ placement = "up" }: { placement?: "up" | "down" }) {
  const { list, activeIndex, select } = useRunway();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node) && !buttonRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    panelRef.current?.querySelector<HTMLButtonElement>("[aria-current='true']")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        className="label flex min-h-11 items-center gap-2 px-1 text-ink-soft transition-colors hover:text-ink"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        ) : (
          <LayoutGrid aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        )}
        Index
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          className={cn(
            "absolute right-0 z-[60] w-[min(92vw,34rem)] border border-line bg-paper/95 p-5 shadow-[0_30px_80px_-40px_rgba(21,19,15,0.45)] backdrop-blur-md",
            placement === "up" ? "bottom-full mb-3" : "top-full mt-3",
          )}
        >
          <p className="eyebrow mb-3 text-muted">The line-up · {list.length} cars</p>
          <ul className="grid max-h-[50vh] grid-cols-1 gap-x-6 overflow-y-auto sm:grid-cols-2">
            {list.map((v, i) => {
              const current = i === activeIndex;
              return (
                <li key={v.id}>
                  <button
                    type="button"
                    aria-current={current ? "true" : undefined}
                    onClick={() => {
                      select(v.id);
                      setOpen(false);
                      buttonRef.current?.focus();
                    }}
                    className={cn(
                      "group flex w-full items-baseline gap-3 border-b border-line py-2.5 text-left transition-colors",
                      current ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    <span className="tabular w-6 shrink-0 text-xs text-muted">{pad(i + 1)}</span>
                    <span className="min-w-0">
                      <span className={cn("block truncate text-sm", current && "font-medium")}>
                        {v.displayName}
                      </span>
                      <span className="block truncate text-xs text-muted">{v.edition}</span>
                    </span>
                    {current && <span aria-hidden="true" className="ml-auto size-1.5 shrink-0 rounded-full bg-ink" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

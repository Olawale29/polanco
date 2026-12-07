"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ImageAsset, Vehicle } from "@/types/vehicle";
import { vehicles } from "@/data/vehicles";
import { categoryLabel } from "@/data/categories";
import { useRunway } from "@/hooks/useRunway";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations";
import { cn, pad } from "@/lib/utils";

/**
 * Six-tile editorial rhythm that repeats down the page. Each tile has its
 * own proportion and picks the photograph that suits it.
 */
const RHYTHM = [
  { span: "md:col-span-7", aspect: "aspect-[4/3]", shot: "hero", offset: "" },
  { span: "md:col-span-5", aspect: "aspect-[4/5]", shot: "interior", offset: "md:mt-28" },
  { span: "md:col-span-4", aspect: "aspect-square", shot: "hero", offset: "" },
  { span: "md:col-span-4", aspect: "aspect-[3/4]", shot: "hero", offset: "md:mt-20" },
  { span: "md:col-span-4", aspect: "aspect-square", shot: "hero", offset: "md:mt-8" },
  { span: "md:col-span-12", aspect: "aspect-[21/9]", shot: "profile", offset: "" },
] as const;

function pickImage(v: Vehicle, shot: (typeof RHYTHM)[number]["shot"]): ImageAsset & { position?: string } {
  if (v.gallery.length === 0) {
    // Video-only vehicle: use the film poster.
    return v.video
      ? { src: v.video.poster, width: 720, height: 1280, alt: v.runway.alt, position: "50% 45%" }
      : v.runway;
  }
  if (shot === "profile") {
    const side = v.gallery.find((g) => g.alt.endsWith("side profile"));
    if (side) return { ...side, position: "50% 64%" };
  }
  if (shot === "interior") {
    const seats = v.gallery.find((g) => g.alt.endsWith("front seats"));
    if (seats) return seats;
  }
  return { ...v.gallery[v.lookbookIndex ?? 0], position: "50% 58%" };
}

export function VehicleLookbook() {
  const { showOnRunway, openDetails } = useRunway();
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced) return;
      const tiles = gsap.utils.toArray<HTMLElement>("[data-lb-tile]");
      tiles.forEach((tile) => {
        const img = tile.querySelector("[data-lb-img]");
        gsap.from(tile, {
          y: 60,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: tile, start: "top 88%", once: true },
        });
        if (img) {
          gsap.fromTo(
            img,
            { clipPath: "inset(12% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "power3.out",
              scrollTrigger: { trigger: tile, start: "top 88%", once: true },
            },
          );
        }
      });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section id="collection" ref={root} aria-labelledby="collection-title" className="scroll-mt-16 bg-paper">
      <div className="mx-auto max-w-[1680px] px-[clamp(1.25rem,3vw,3rem)] pb-28 pt-28 md:pt-40">
        <header className="grid gap-8 border-b border-line pb-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-muted">The collection</p>
            <h2 id="collection-title" className="font-display mt-4 text-[clamp(2.75rem,6vw,6.25rem)] leading-[0.92] tracking-[-0.02em]">
              A lookbook of
              <br />
              <em>the floor.</em>
            </h2>
          </div>
          <p className="max-w-[40ch] text-[0.9375rem] leading-relaxed text-ink-soft md:col-span-4 md:col-start-9">
            Every car below was photographed in the Polanco showroom. Open one to see the full set, or send it back to
            the runway.
          </p>
        </header>

        <ol className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-12 md:gap-x-8 md:gap-y-20">
          {vehicles.map((v, i) => {
            const layout = RHYTHM[i % RHYTHM.length];
            const img = pickImage(v, layout.shot);
            const wide = layout.span === "md:col-span-12";
            const first = i % RHYTHM.length === 0;
            return (
              <li
                key={v.id}
                data-lb-tile
                className={cn(
                  "lb-figure",
                  layout.span,
                  layout.offset,
                  wide || first ? "col-span-2" : "col-span-1",
                )}
              >
                <figure>
                  <button
                    type="button"
                    onClick={() => openDetails(v.id)}
                    className={cn("relative block w-full overflow-hidden bg-bone", layout.aspect)}
                    aria-label={`Open details: ${v.displayName}, ${v.edition}`}
                  >
                    <span data-lb-img className="absolute inset-0 block">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={wide ? "100vw" : "(min-width: 768px) 45vw, 50vw"}
                        className="object-cover"
                        style={{ objectPosition: img.position ?? "50% 50%" }}
                      />
                    </span>
                  </button>
                  <figcaption className="mt-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="eyebrow flex gap-2 text-muted">
                        <span className="tabular text-ink">{pad(i + 1)}</span>
                        <span className="hidden sm:inline">{categoryLabel(v.category)}</span>
                      </p>
                      <p className="font-display mt-1.5 text-xl leading-tight md:text-2xl">{v.displayName}</p>
                      <p className="text-xs text-muted">{v.edition}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => showOnRunway(v.id)}
                      className="label link-line mt-1 hidden shrink-0 items-center gap-1 text-ink-soft hover:text-ink sm:inline-flex"
                    >
                      On the runway
                      <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                      <span className="sr-only">: {v.displayName}, {v.edition}</span>
                    </button>
                  </figcaption>
                  <button
                    type="button"
                    onClick={() => showOnRunway(v.id)}
                    className="label mt-2 min-h-11 text-ink-soft sm:hidden"
                  >
                    On the runway →<span className="sr-only">: {v.displayName}</span>
                  </button>
                </figure>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

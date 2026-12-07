"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Film } from "@/types/vehicle";
import { films } from "@/data/films";
import { useRunway } from "@/hooks/useRunway";
import { useIsDesktopRunway, useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations";
import { vehicleEnquiryLink } from "@/lib/whatsapp";
import { pad } from "@/lib/utils";
import { EngineSoundButton } from "@/components/audio/EngineSoundButton";

/** Plays only while on screen; never loads before it is near the viewport. */
function ReelVideo({ film }: { film: Film }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduced) {
          if (v.preload === "none") v.preload = "auto";
          void v.play().catch(() => undefined);
        } else {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [reduced]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={film.video.src}
      poster={film.video.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={film.video.label}
    />
  );
}

function FilmCard({ film, index }: { film: Film; index: number }) {
  const { showOnRunway } = useRunway();
  return (
    <article className="on-dark relative w-[min(78vw,22rem)] shrink-0 md:w-[clamp(17rem,22vw,24rem)]" aria-label={film.displayName}>
      <div className="relative aspect-[9/16] overflow-hidden bg-ink">
        <ReelVideo film={film} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
        <p className="eyebrow absolute left-4 top-4 text-paper/80">
          <span className="tabular">{pad(index + 1)}</span>
        </p>
        <div className="absolute inset-x-0 bottom-0 p-5 text-paper">
          <p className="label text-paper/70">{film.manufacturer}</p>
          <h3 className="font-display mt-1 text-3xl leading-none">{film.model}</h3>
          <p className="mt-2 text-xs text-paper/70">{film.colour}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {film.engineSound && (
              <EngineSoundButton
                vehicleId={film.vehicleId ?? film.id}
                vehicleName={film.displayName}
                sound={film.engineSound}
                tone="dark"
              />
            )}
            {film.vehicleId ? (
              <button
                type="button"
                onClick={() => showOnRunway(film.vehicleId!)}
                className="label inline-flex min-h-11 items-center gap-1 border-b border-paper/40 text-paper hover:border-paper"
              >
                On the runway <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              </button>
            ) : (
              <a
                href={vehicleEnquiryLink(`${film.displayName} (${film.colour})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="label inline-flex min-h-11 items-center gap-1 border-b border-paper/40 text-paper hover:border-paper"
              >
                Enquire <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                <span className="sr-only">about the {film.displayName} on WhatsApp (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function CinematicReel() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktopRunway();
  const reduced = useReducedMotion();
  const pinned = isDesktop && !reduced;

  useGSAP(
    () => {
      if (!pinned || !track.current || !section.current) return;
      const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
      gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      ScrollTrigger.refresh();
    },
    { scope: section, dependencies: [pinned], revertOnUpdate: true },
  );

  return (
    <section id="reel" ref={section} aria-labelledby="reel-title" className="scroll-mt-0 overflow-hidden bg-ink text-paper">
      <div className={pinned ? "flex h-[100svh] items-center" : "py-24"}>
        <div
          ref={track}
          className={
            pinned
              ? "flex items-center gap-8 pl-[clamp(1.25rem,3vw,3rem)] pr-[12vw]"
              : "no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:gap-6"
          }
        >
          <div className="w-[min(86vw,30rem)] shrink-0 snap-start pr-6 md:w-[clamp(20rem,28vw,30rem)]">
            <p className="eyebrow text-paper/60">The reel</p>
            <h2 id="reel-title" className="font-display mt-4 text-[clamp(2.75rem,5vw,5.5rem)] leading-[0.92]">
              Filmed on
              <br />
              <em>the floor.</em>
            </h2>
            <p className="mt-6 max-w-[34ch] text-[0.9375rem] leading-relaxed text-paper/70">
              Short films from the Polanco showroom, including cars that are only on film. They play silently; the
              Porsche carries its own engine recording.
            </p>
            {pinned && <p className="label mt-10 text-paper/50">Scroll to move through the reel →</p>}
          </div>
          {films.map((f, i) => (
            <div key={f.id} className="snap-start">
              <FilmCard film={f} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

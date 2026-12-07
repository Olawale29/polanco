"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useMediaQuery";

/*
 * Concept copy. It describes the experience rather than making claims about
 * the company's history. Replace with management-approved text.
 */
export function BrandIntroduction() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-about-line]", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
      gsap.fromTo(
        "[data-about-img]",
        { yPercent: 8 },
        {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="scroll-mt-16 bg-ivory">
      <div className="mx-auto grid max-w-[1680px] gap-16 px-[clamp(1.25rem,3vw,3rem)] py-28 md:grid-cols-12 md:py-40">
        <div className="md:col-span-6 lg:col-span-5">
          <p className="eyebrow text-muted" data-about-line>
            Polanco Exotic Cars · Lagos
          </p>
          <h2
            id="about-title"
            className="font-display mt-6 text-[clamp(2.4rem,4.6vw,4.75rem)] leading-[0.98] tracking-[-0.015em]"
            data-about-line
          >
            Some cars are bought on paper. <em>These are chosen in person.</em>
          </h2>
          <div className="mt-10 max-w-[46ch] space-y-5 text-[0.9375rem] leading-relaxed text-ink-soft" data-about-line>
            <p>
              Polanco is a showroom for cars with presence: supercars, flagship SUVs and the quicker end of the
              saloon line-up, presented the way they deserve to be seen.
            </p>
            <p>
              This site brings the floor to the screen. Walk the runway, open any car to see every photograph, listen
              where there is a recording, and when something speaks to you, the team is one message away.
            </p>
          </div>
        </div>

        <div className="relative grid grid-cols-5 gap-4 md:col-span-6 lg:col-span-6 lg:col-start-7">
          <div className="relative col-span-3 aspect-[3/4] overflow-hidden bg-bone">
            <div data-about-img className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src="/images/vehicles/rr-cullinan/03.webp"
                alt="Rolls-Royce Cullinan front seats in orange and black leather"
                fill
                sizes="(min-width: 768px) 30vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="col-span-2 mt-24 space-y-4">
            <div className="relative aspect-square overflow-hidden bg-bone">
              <Image
                src="/images/vehicles/huracan-green/02.webp"
                alt="Lamborghini Huracán steering wheel and digital instruments"
                fill
                sizes="(min-width: 768px) 20vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-bone">
              <Image
                src="/images/vehicles/g63-matte-black/08.webp"
                alt="Mercedes-AMG G 63 wheel with red brake caliper"
                fill
                sizes="(min-width: 768px) 20vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

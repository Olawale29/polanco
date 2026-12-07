"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useRunway } from "@/hooks/useRunway";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { getVehicle, enquiryName } from "@/data/vehicles";
import { categoryLabel } from "@/data/categories";
import { vehicleEnquiryLink } from "@/lib/whatsapp";
import { gsap } from "@/lib/animations";
import { stopEngineAudio } from "@/hooks/useEngineAudio";
import { pad } from "@/lib/utils";
import { EngineSoundButton } from "@/components/audio/EngineSoundButton";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { priceFor } from "@/data/pricing";
import { formatNaira } from "@/lib/format";
import { VehicleGallery } from "./VehicleGallery";

/** Full-screen editorial panel for one vehicle. */
export function VehicleDetails() {
  const { detailsId, closeDetails, openDetails, list, select } = useRunway();
  const vehicle = detailsId ? getVehicle(detailsId) : undefined;
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const position = vehicle ? list.findIndex((v) => v.id === vehicle.id) : -1;

  // Open: lock scroll, animate in, move focus. Close: restore.
  useEffect(() => {
    if (!detailsId) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus?.();
    };
  }, [detailsId]);

  useEffect(() => {
    if (!detailsId || !panel.current) return;
    if (reduced) {
      gsap.fromTo(panel.current, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      return;
    }
    const tl = gsap.timeline();
    tl.fromTo(
      panel.current,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power3.inOut" },
    ).from(
      panel.current.querySelectorAll("[data-detail-reveal]"),
      { y: 18, opacity: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" },
      "-=0.25",
    );
    return () => {
      tl.kill();
    };
    // Re-run only when the panel first opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailsId === null]);

  // Escape closes; Tab stays inside the dialog.
  useEffect(() => {
    if (!detailsId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        stopEngineAudio();
        closeDetails();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const focusables = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detailsId, closeDetails]);

  if (!vehicle) return null;

  const price = priceFor(vehicle.id);

  const go = (delta: number) => {
    const target = list[position + delta];
    if (!target) return;
    stopEngineAudio();
    select(target.id);
    openDetails(target.id);
  };

  const photos = vehicle.gallery.length ? vehicle.gallery : [vehicle.runway];

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-details-title"
      className="fixed inset-0 z-[90] flex flex-col bg-paper"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-[clamp(1rem,2.5vw,2.5rem)]">
        <p className="eyebrow text-muted">
          <span className="tabular text-ink">{pad(position + 1)}</span> / {pad(list.length)} ·{" "}
          {categoryLabel(vehicle.category)}
        </p>
        <div className="flex items-center gap-1.5">
          <button type="button" className="btn-round" onClick={() => go(-1)} disabled={position <= 0} aria-label="Previous vehicle">
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            className="btn-round"
            onClick={() => go(1)}
            disabled={position >= list.length - 1}
            aria-label="Next vehicle"
          >
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
          </button>
          <button
            ref={closeBtn}
            type="button"
            className="btn-round ml-2 border-ink"
            onClick={() => {
              stopEngineAudio();
              closeDetails();
            }}
            aria-label="Close details"
          >
            <X aria-hidden="true" className="size-4" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1.5fr)_minmax(360px,1fr)] lg:overflow-hidden">
        <div className="h-[58svh] min-h-0 lg:h-auto" data-detail-reveal>
          <VehicleGallery
            key={vehicle.id}
            images={photos}
            video={vehicle.video}
            preferVideo={vehicle.gallery.length === 0}
          />
        </div>

        <div className="min-h-0 overflow-y-auto border-line px-[clamp(1.25rem,3vw,3.5rem)] pb-16 pt-10 lg:border-l">
          <p className="label text-ink-soft" data-detail-reveal>
            {vehicle.manufacturer}
          </p>
          <h2 id="vehicle-details-title" className="font-display mt-2 text-[clamp(2.6rem,4vw,4.25rem)] leading-[0.95]" data-detail-reveal>
            {vehicle.model}
          </h2>
          <p className="mt-3 text-sm text-muted" data-detail-reveal>
            {vehicle.displayName} · {vehicle.edition}
          </p>

          <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-ink-soft" data-detail-reveal>
            {vehicle.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5" data-detail-reveal>
            <a
              className="btn btn-solid"
              href={vehicleEnquiryLink(enquiryName(vehicle))}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire on WhatsApp
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {vehicle.engineSound && (
              <EngineSoundButton vehicleId={vehicle.id} vehicleName={vehicle.displayName} sound={vehicle.engineSound} />
            )}
            <AddToCartButton vehicleId={vehicle.id} />
          </div>

          <dl className="mt-12 border-t border-line" data-detail-reveal>
            {[
              ...(price != null ? [["Price", `${formatNaira(price)} (demo)`]] : []),
              ["Manufacturer", vehicle.manufacturer],
              ["Model", vehicle.model],
              ["Exterior", vehicle.colour.exterior],
              ...(vehicle.colour.interior ? [["Interior", vehicle.colour.interior]] : []),
              ["Category", categoryLabel(vehicle.category)],
              ...vehicle.specs.map((s) => [s.label, s.value]),
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-3.5 text-sm">
                <dt className="label text-muted">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10" data-detail-reveal>
            <h3 className="eyebrow text-muted">In the photographs</h3>
            <ul className="mt-4 space-y-2.5">
              {vehicle.observed.map((o) => (
                <li key={o} className="flex gap-3 text-sm text-ink-soft">
                  <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-champagne" />
                  {o}
                </li>
              ))}
            </ul>
          </div>

          {vehicle.specs.length === 0 && (
            <p className="mt-10 max-w-[44ch] border-l border-champagne pl-4 text-xs leading-relaxed text-muted" data-detail-reveal>
              Specification, model year and availability are confirmed by the Polanco team on request.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

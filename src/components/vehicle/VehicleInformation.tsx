"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Vehicle } from "@/types/vehicle";
import { categoryLabel } from "@/data/categories";
import { enquiryName } from "@/data/vehicles";
import { vehicleEnquiryLink } from "@/lib/whatsapp";
import { gsap, useGSAP } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn, pad } from "@/lib/utils";
import { EngineSoundButton } from "@/components/audio/EngineSoundButton";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";

interface Props {
  vehicle: Vehicle;
  index: number;
  total: number;
  onDetails: () => void;
  className?: string;
  compact?: boolean;
}

/** Name, colour, description and actions for the featured car. */
export function VehicleInformation({ vehicle, index, total, onDetails, className, compact }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-reveal]", {
        y: 14,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.05,
        delay: 0.18,
      });
    },
    { dependencies: [vehicle.id], scope: root, revertOnUpdate: true },
  );

  return (
    <div ref={root} className={cn("text-ink", className)}>
      <p className="eyebrow flex items-center gap-3 text-muted" data-reveal>
        <span className="tabular text-ink">{pad(index + 1)}</span>
        <span aria-hidden="true" className="h-px w-6 bg-silver" />
        <span>{categoryLabel(vehicle.category)}</span>
        <span className="sr-only">
          , vehicle {index + 1} of {total}
        </span>
      </p>

      <h2 className="mt-3" data-reveal>
        <span className="label block text-ink-soft">{vehicle.manufacturer}</span>
        <span
          className={cn(
            "font-display mt-1.5 block leading-[0.95]",
            compact ? "text-[2.5rem]" : "text-[clamp(2.2rem,3.3vw,3.5rem)]",
          )}
        >
          {vehicle.model}
        </span>
      </h2>

      <p className="mt-2 text-sm text-muted" data-reveal>
        <span className="text-ink-soft">{vehicle.colour.exterior}</span>
        {vehicle.colour.interior && (
          <>
            <span aria-hidden="true" className="mx-2 text-silver">/</span>
            <span>{vehicle.colour.interior} interior</span>
          </>
        )}
      </p>

      <p
        className={cn(
          "mt-3 max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-soft",
          !compact && "line-clamp-2",
        )}
        data-reveal
      >
        {vehicle.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2.5" data-reveal>
        <a
          className="btn btn-solid"
          href={vehicleEnquiryLink(enquiryName(vehicle))}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire
          <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          <span className="sr-only">about the {vehicle.displayName} on WhatsApp (opens in a new tab)</span>
        </a>
        <button type="button" className="btn btn-ghost" onClick={onDetails}>
          Details
          <span className="sr-only">for the {vehicle.displayName}</span>
        </button>
        <AddToCartButton vehicleId={vehicle.id} />
        {vehicle.engineSound && (
          <EngineSoundButton
            vehicleId={vehicle.id}
            vehicleName={vehicle.displayName}
            sound={vehicle.engineSound}
          />
        )}
      </div>
    </div>
  );
}

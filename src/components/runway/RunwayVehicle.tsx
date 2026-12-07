"use client";

import Image from "next/image";
import type { Ref } from "react";
import type { Vehicle } from "@/types/vehicle";
import { cn } from "@/lib/utils";

interface Props {
  vehicle: Vehicle;
  slot: number;
  width: number;
  eager: boolean;
  onActivate: () => void;
  ref?: Ref<HTMLDivElement>;
}

/** One car on the desktop runway. Position is driven by GSAP from the parent. */
export function RunwayVehicle({ vehicle, slot, width, eager, onActivate, ref }: Props) {
  const featured = slot === 0;
  const inQueue = slot > 0;
  const name = `${vehicle.displayName}, ${vehicle.edition}`;

  return (
    <div
      ref={ref}
      className="runway-car absolute left-0 top-0"
      style={{ width, opacity: 0 }}
      data-slot={slot}
    >
      <button
        type="button"
        onClick={onActivate}
        tabIndex={featured ? 0 : -1}
        aria-hidden={featured ? undefined : true}
        aria-label={featured ? `View details: ${name}` : undefined}
        className={cn(
          "group relative block w-full cursor-pointer",
          inQueue && "transition-[filter] duration-500 hover:brightness-105",
          slot < 0 && "pointer-events-none",
        )}
      >
        <span className="car-shadow" aria-hidden="true" />
        <Image
          src={vehicle.runway.src}
          alt={featured ? vehicle.runway.alt : ""}
          width={vehicle.runway.width}
          height={vehicle.runway.height}
          sizes="(min-width: 900px) 52vw, 92vw"
          preload={eager}
          loading={eager ? "eager" : "lazy"}
          draggable={false}
          className="relative block h-auto w-full select-none"
        />
      </button>
    </div>
  );
}

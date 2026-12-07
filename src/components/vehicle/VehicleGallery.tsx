"use client";

import Image from "next/image";
import { useState } from "react";
import { Film, Images } from "lucide-react";
import type { ImageAsset, VideoAsset } from "@/types/vehicle";
import { cn } from "@/lib/utils";

interface Props {
  images: ImageAsset[];
  video?: VideoAsset;
  /** Show the film first (used when there are no studio photographs). */
  preferVideo?: boolean;
}

/** Large photograph with a thumbnail strip, plus an optional muted film. */
export function VehicleGallery({ images, video, preferVideo }: Props) {
  const [mode, setMode] = useState<"photos" | "film">(preferVideo && video ? "film" : "photos");
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden bg-bone">
        {mode === "photos" && current && (
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="animate-[fade_0.5s_ease] object-contain"
            preload={index === 0}
          />
        )}
        {mode === "film" && video && (
          <video
            key={video.src}
            className="absolute inset-0 h-full w-full object-contain"
            src={video.src}
            poster={video.poster}
            muted
            autoPlay
            loop
            playsInline
            controls
            preload="metadata"
            aria-label={video.label}
          />
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-line bg-paper px-4 py-3">
        {video && images.length > 0 && (
          <div className="flex shrink-0 items-center gap-1 pr-2" role="group" aria-label="Media">
            <button
              type="button"
              onClick={() => setMode("photos")}
              aria-pressed={mode === "photos"}
              className={cn("label flex min-h-11 items-center gap-1.5 px-2", mode === "photos" ? "text-ink" : "text-muted")}
            >
              <Images aria-hidden="true" className="size-3.5" strokeWidth={1.5} /> Photos
            </button>
            <button
              type="button"
              onClick={() => setMode("film")}
              aria-pressed={mode === "film"}
              className={cn("label flex min-h-11 items-center gap-1.5 px-2", mode === "film" ? "text-ink" : "text-muted")}
            >
              <Film aria-hidden="true" className="size-3.5" strokeWidth={1.5} /> Film
            </button>
          </div>
        )}
        {mode === "photos" && images.length > 1 && (
          <ul className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto" aria-label="Photographs">
            {images.map((img, i) => (
              <li key={img.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={i === index ? "true" : undefined}
                  aria-label={`Show photograph ${i + 1}: ${img.alt}`}
                  className={cn(
                    "relative block size-14 overflow-hidden bg-bone transition-opacity",
                    i === index ? "opacity-100 ring-1 ring-ink ring-offset-2 ring-offset-paper" : "opacity-55 hover:opacity-100",
                  )}
                >
                  <Image src={img.src} alt="" fill sizes="56px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {mode === "photos" && current && (
          <p className="tabular ml-auto hidden shrink-0 text-xs text-muted md:block">
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </p>
        )}
        {mode === "film" && (
          <p className="text-xs text-muted">Filmed in the Polanco showroom. Sound is off; use Rev Engine for the recording where available.</p>
        )}
      </div>
    </div>
  );
}

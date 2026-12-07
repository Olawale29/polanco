import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { generalEnquiryLink } from "@/lib/whatsapp";
import { BrandMark } from "./Header";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ivory">
      <div className="mx-auto max-w-[1680px] px-[clamp(1.25rem,3vw,3rem)] py-14">
        <div className="grid items-start gap-10 md:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
            {[
              ["#runway", "Runway"],
              ["#collection", "Collection"],
              ["#reel", "Films"],
              ["#about", "About"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="label link-line text-ink-soft hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
          <BrandMark className="md:justify-self-center" />
          <div className="flex flex-wrap gap-x-7 gap-y-3 md:justify-end">
            <a
              href={generalEnquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-line inline-flex items-center gap-1 text-ink"
            >
              WhatsApp <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-line inline-flex items-center gap-1 text-ink"
            >
              Instagram <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-muted md:flex-row">
          <p>© {siteConfig.brand}, {siteConfig.city}</p>
          <p>
            Concept demonstration. Photography and film from {siteConfig.brand}. Vehicle details are shown only where
            they can be confirmed.
          </p>
        </div>
      </div>
    </footer>
  );
}

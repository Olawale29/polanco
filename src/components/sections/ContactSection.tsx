import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { generalEnquiryLink } from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 border-t border-line bg-paper">
      <div className="mx-auto grid max-w-[1680px] gap-14 px-[clamp(1.25rem,3vw,3rem)] py-28 md:grid-cols-12 md:py-36">
        <div className="md:col-span-7">
          <p className="eyebrow text-muted">Contact</p>
          <h2 id="contact-title" className="font-display mt-5 text-[clamp(3rem,7vw,7.5rem)] leading-[0.9] tracking-[-0.02em]">
            Ask about
            <br />
            <em>any car.</em>
          </h2>
          <p className="mt-8 max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-soft">
            Message the Polanco sales team on WhatsApp for availability, specification and viewings. Choosing a car
            first adds its name to your message.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Message on WhatsApp
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Instagram
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-5 md:pt-8">
          <div className="relative aspect-[4/3] overflow-hidden bg-bone">
            <Image
              src="/images/vehicles/g63-matte-black/09.webp"
              alt="Matte black Mercedes-AMG G 63 in profile in the Polanco showroom"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "50% 62%" }}
            />
          </div>
          <dl className="mt-8 border-t border-line text-sm">
            <div className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt className="label text-muted">Sales</dt>
              <dd>
                <a href={`tel:+${siteConfig.whatsappNumber}`} className="link-line tabular">
                  {siteConfig.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt className="label text-muted">Instagram</dt>
              <dd>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                  {siteConfig.instagramHandle}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt className="label text-muted">City</dt>
              <dd>{siteConfig.city}, Nigeria</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

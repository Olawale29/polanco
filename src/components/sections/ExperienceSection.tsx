import Image from "next/image";

const steps = [
  {
    n: "I",
    title: "See it",
    body: "Every car in full: the stance on the runway, then each photograph from wheel to headliner.",
    image: {
      src: "/images/vehicles/avatr-12/07.webp",
      alt: "AVATR 12 multi-spoke wheel with red brake caliper",
    },
  },
  {
    n: "II",
    title: "Hear it",
    body: "Where Polanco has recorded a car on the showroom floor, one press plays the engine as it really sounds.",
    image: {
      src: "/images/vehicles/g63-black-red/02.webp",
      alt: "Mercedes-AMG G 63 carbon steering wheel and digital cockpit",
    },
  },
  {
    n: "III",
    title: "Ask for it",
    body: "Every car carries its own WhatsApp message, already written, so the conversation starts with the right car.",
    image: {
      src: "/images/vehicles/lexus-lx700h/04.webp",
      alt: "Lexus LX 700h rear seats in quilted saddle leather",
    },
  },
];

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" className="border-t border-line bg-ivory">
      <div className="mx-auto max-w-[1680px] px-[clamp(1.25rem,3vw,3rem)] py-24 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="experience-title" className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-none">
            The showroom, <em>online.</em>
          </h2>
          <p className="eyebrow text-muted">Three ways in</p>
        </div>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <li key={s.n} className="group">
              <div className="relative aspect-[5/4] overflow-hidden bg-bone">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width: 768px) 32vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6 grid grid-cols-[3rem_1fr] gap-2 border-t border-line pt-5">
                <span className="font-display text-lg italic text-champagne">{s.n}</span>
                <div>
                  <h3 className="label text-ink">{s.title}</h3>
                  <p className="mt-3 max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

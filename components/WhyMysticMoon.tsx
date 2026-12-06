import { brand } from "@/lib/brand";
import { CrescentMoon, SparkleStar } from "./MysticIcons";

const pillars = [
  {
    title: "Intuitive & Grounded",
    description:
      "Each tarot session blends traditional symbolism with compassionate, practical guidance you can actually use.",
  },
  {
    title: "Small-Batch Rituals",
    description:
      "Our scented candles are hand-poured in small batches using clean soy wax, pure essential oils, and botanicals.",
  },
  {
    title: "Ethically Cleansed Crystals",
    description:
      "Every crystal bracelet is hand-strung, smoke-cleansed, and charged under moonlight before it reaches your wrist.",
  },
];

export function WhyMysticMoon() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[340px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-start/15 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
            <CrescentMoon className="h-4 w-4" />
            <span>The {brand.name} Promise</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
            Crafted with Reverence &amp; Intention
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="mystic-card rounded-2xl p-6 text-center sm:p-7"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-background/70 text-gold">
                <SparkleStar className="h-4 w-4" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

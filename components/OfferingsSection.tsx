import { brand } from "@/lib/brand";
import { getWhatsAppLink } from "@/lib/contact";
import {
  CandleIcon,
  CrystalBraceletIcon,
  SparkleStar,
  TarotCardIcon,
  WhatsAppIcon,
} from "./MysticIcons";

interface OfferingItem {
  title: string;
  subtitle: string;
  price: string;
  description: string;
}

interface OfferingCategory {
  id: string;
  title: string;
  eyebrow: string;
  icon: React.ReactNode;
  items: OfferingItem[];
}

const categories: OfferingCategory[] = [
  {
    id: "tarot-sessions",
    title: "Tarot Card Readings",
    eyebrow: "1:1 Intuitive Sessions",
    icon: <TarotCardIcon className="h-6 w-6 text-gold" />,
    items: [
      {
        title: "Lunar Clarity Spread",
        subtitle: "30 Mins · Video or Voice",
        price: "₹999",
        description:
          "A focused three-to-five card reading to untangle immediate decisions, energy blocks, and next steps.",
      },
      {
        title: "Love & Soul Alignment",
        subtitle: "45 Mins · Deep Dive",
        price: "₹1,499",
        description:
          "Explore emotional patterns, relationship dynamics, and heart-centered guidance with gentle clarity.",
      },
      {
        title: "Celestial Year Ahead",
        subtitle: "60 Mins · 12-House Spread",
        price: "₹2,199",
        description:
          "A comprehensive month-by-month tarot & oracle forecast covering career, love, and spiritual growth.",
      },
    ],
  },
  {
    id: "candles",
    title: "Scented Ritual Candles",
    eyebrow: "Small-Batch Soy & Botanicals",
    icon: <CandleIcon className="h-6 w-6 text-gold" />,
    items: [
      {
        title: "Midnight Lavender & Sage",
        subtitle: "220g · 45h Burn Time",
        price: "₹849",
        description:
          "Calming French lavender and white sage to clear stagnant energy and invite restful evening rituals.",
      },
      {
        title: "Velvet Rose & Amber",
        subtitle: "220g · 45h Burn Time",
        price: "₹899",
        description:
          "Warm golden amber layered with damask rose petals to nurture self-love, warmth, and attraction.",
      },
      {
        title: "Celestial Sandalwood",
        subtitle: "240g · Wooden Wick",
        price: "₹949",
        description:
          "Grounding Mysore sandalwood, frankincense, and vanilla bean for deep meditation and focus.",
      },
    ],
  },
  {
    id: "bracelets",
    title: "Crystal Bracelets",
    eyebrow: "Moon-Cleansed Gemstones",
    icon: <CrystalBraceletIcon className="h-6 w-6 text-gold" />,
    items: [
      {
        title: "Amethyst Intuition",
        subtitle: "8mm Natural Beads · Gold Spacer",
        price: "₹799",
        description:
          "Deep violet amethyst paired with a subtle gold accent bead to quiet the mind and heighten intuition.",
      },
      {
        title: "Rose Quartz Harmony",
        subtitle: "8mm Natural Beads · Gold Spacer",
        price: "₹799",
        description:
          "Soft blush rose quartz energized under the full moon to invite compassion, peace, and emotional balance.",
      },
      {
        title: "Black Tourmaline Shield",
        subtitle: "8mm Matte & Polished Beads",
        price: "₹849",
        description:
          "Grounding protective stones designed to absorb negativity and keep your daily aura centered.",
      },
    ],
  },
];

export function OfferingsSection() {
  return (
    <section id="shop" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
            <SparkleStar className="h-3 w-3" />
            <span>Curated Offerings</span>
            <SparkleStar className="h-3 w-3" />
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
            Treasures for Mind, Spirit &amp; Space
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Every reading and handcrafted piece at {brand.name} is prepared with
            intention, warmth, and reverence.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {categories.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              <div className="mb-6 flex flex-col gap-2 border-b border-gold/20 pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/35 bg-card shadow-[0_0_24px_rgba(109,40,217,0.25)]">
                    {category.icon}
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-widest text-gold uppercase">
                      {category.eyebrow}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <article
                    key={item.title}
                    className="mystic-card flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-display text-lg font-semibold text-foreground">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs font-medium text-muted">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-gold/40 bg-background/70 px-3 py-1 text-xs font-semibold text-gold">
                          {item.price}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gold/15">
                      <a
                        href={getWhatsAppLink(
                          `Hello ${brand.name}, I'm interested in "${item.title}" (${item.price}). Could you share more details?`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/45 bg-background/60 px-4 py-2.5 text-xs font-medium text-foreground transition-all hover:border-gold hover:bg-gold hover:text-background"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-gold transition-colors group-hover:text-background" />
                        <span>Inquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

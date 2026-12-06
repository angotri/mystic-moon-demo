"use client";

import { useEffect, useRef, useState } from "react";
import { getWhatsAppLink } from "@/lib/contact";
import {
  CandleIcon,
  CrystalBraceletIcon,
  SparkleStar,
  WhatsAppIcon,
} from "./MysticIcons";

type CategoryFilter = "All" | "Scented Candles" | "Bracelets";

interface Product {
  name: string;
  category: Exclude<CategoryFilter, "All">;
  price: string;
  benefit: string;
  tag: "Bestseller" | "New" | "Limited";
  gradient: string;
}

const tabs: CategoryFilter[] = ["All", "Scented Candles", "Bracelets"];

const products: Product[] = [
  {
    name: "Lavender Calm",
    category: "Scented Candles",
    price: "₹449",
    benefit: "Eases restless thoughts and deepens evening sleep.",
    tag: "Bestseller",
    gradient: "from-[#4C1D95] via-[#6D28D9]/70 to-[#1E1233]",
  },
  {
    name: "Rose Quartz Love",
    category: "Scented Candles",
    price: "₹499",
    benefit: "Warm damask rose & amber to nurture heart energy.",
    tag: "New",
    gradient: "from-[#7E22CE]/80 via-[#A855F7]/50 to-[#1E1233]",
  },
  {
    name: "Sandalwood Peace",
    category: "Scented Candles",
    price: "₹549",
    benefit: "Grounding Mysore sandalwood for quiet meditation.",
    tag: "Bestseller",
    gradient: "from-[#5B21B6] via-[#D4AF37]/30 to-[#1E1233]",
  },
  {
    name: "Vanilla Moon",
    category: "Scented Candles",
    price: "₹399",
    benefit: "Soft toasted vanilla bean for cozy sanctuary nights.",
    tag: "New",
    gradient: "from-[#6D28D9]/75 via-[#9333EA]/45 to-[#1E1233]",
  },
  {
    name: "Amethyst Calm",
    category: "Bracelets",
    price: "₹699",
    benefit: "Quiets mental noise and sharpens daily intuition.",
    tag: "Bestseller",
    gradient: "from-[#581C87] via-[#A855F7]/55 to-[#1E1233]",
  },
  {
    name: "Rose Quartz Heart",
    category: "Bracelets",
    price: "₹649",
    benefit: "Invites compassion, emotional balance and harmony.",
    tag: "New",
    gradient: "from-[#6B21A8] via-[#C084FC]/45 to-[#1E1233]",
  },
  {
    name: "Tiger Eye Courage",
    category: "Bracelets",
    price: "₹749",
    benefit: "Boosts grounded confidence, focus and inner strength.",
    tag: "Bestseller",
    gradient: "from-[#4C1D95] via-[#D4AF37]/35 to-[#1E1233]",
  },
  {
    name: "Black Obsidian Protection",
    category: "Bracelets",
    price: "₹799",
    benefit: "Shields your aura from heavy or draining energy.",
    tag: "Limited",
    gradient: "from-[#2E1065] via-[#6D28D9]/55 to-[#120A1F]",
  },
];

export function ShopSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<CategoryFilter>("All");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredProducts =
    activeTab === "All"
      ? products
      : products.filter((p) => p.category === activeTab);

  return (
    <section
      ref={sectionRef}
      id="shop"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-24 -z-10 h-[360px] w-[520px] rounded-full bg-brand-end/15 blur-[130px]"
      />

      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {/* Heading & Subtext */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
            <SparkleStar className="h-3 w-3" />
            <span>Sacred Collection</span>
            <SparkleStar className="h-3 w-3" />
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
            Handcrafted Candles &amp; Crystal Bracelets
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Small-batch products made with intention.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-all sm:text-sm ${
                  isActive
                    ? "gold-gradient text-background shadow-[0_6px_22px_rgba(212,175,55,0.35)]"
                    : "border border-gold/30 bg-card/70 text-muted hover:border-gold/70 hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Product Grid: 2 columns on mobile, 4 on desktop */}
        <div
          key={activeTab}
          className="animate-fade-in mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => (
            <article
              key={product.name}
              className="mystic-card flex flex-col justify-between overflow-hidden rounded-2xl p-3.5 sm:p-5"
            >
              <div>
                {/* Gradient Placeholder Image */}
                <div
                  className={`relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-gold/25 bg-gradient-to-br ${product.gradient} sm:h-44`}
                >
                  <SparkleStar className="absolute left-3 top-3 h-3 w-3 text-gold/60" />
                  <SparkleStar className="absolute bottom-3 right-3 h-2.5 w-2.5 text-foreground/45" />

                  <span className="absolute right-2.5 top-2.5 rounded-full border border-gold/45 bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-gold uppercase backdrop-blur-sm">
                    {product.tag}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-background/50 text-gold shadow-[0_0_24px_rgba(212,175,55,0.2)] backdrop-blur-sm">
                    {product.category === "Scented Candles" ? (
                      <CandleIcon className="h-7 w-7" />
                    ) : (
                      <CrystalBraceletIcon className="h-7 w-7" />
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="mt-4">
                  <h3 className="font-display text-sm font-semibold leading-snug text-foreground sm:text-base">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {product.benefit}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-gold/15 pt-3.5">
                <p className="font-display text-lg font-bold text-gold sm:text-xl">
                  {product.price}
                </p>

                <a
                  href={getWhatsAppLink(
                    `Hi, I want to order the ${product.name} (${product.price})`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-gold/55 bg-background/65 px-3 py-2 text-[11px] font-semibold text-foreground transition-all hover:border-gold hover:bg-gold hover:text-background sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-gold transition-colors group-hover:text-background" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Below-grid delivery note */}
        <p className="mt-10 text-center text-xs tracking-wide text-muted sm:text-sm">
          Free delivery over ₹999 • Hand-poured in small batches • Cash on
          delivery available
        </p>
      </div>
    </section>
  );
}

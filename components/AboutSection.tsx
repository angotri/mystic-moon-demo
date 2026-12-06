"use client";

import { useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand";
import { getWhatsAppLink } from "@/lib/contact";
import { CrescentMoon, SparkleStar, WhatsAppIcon } from "./MysticIcons";

const badges = [
  "Intuitive Readings",
  "Hand-Poured Candles",
  "Ethically Sourced Crystals",
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 -z-10 h-[340px] w-[480px] -translate-y-1/2 rounded-full bg-brand-start/18 blur-[130px]"
      />

      <div
        className={`mx-auto max-w-5xl transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Left Column: Circular Gradient Placeholder Portrait */}
          <div className="flex justify-center md:col-span-5">
            <div className="relative flex items-center justify-center">
              {/* Soft outer glow */}
              <div
                aria-hidden="true"
                className="animate-pulse-glow absolute h-64 w-64 rounded-full bg-gradient-to-tr from-brand-start/40 via-brand-end/30 to-gold/25 blur-2xl sm:h-72 sm:w-72"
              />

              {/* Circular portrait with gold border */}
              <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-2 border-gold/75 bg-gradient-to-br from-[#3B1D6E] via-card to-background p-3 shadow-[0_20px_50px_rgba(109,40,217,0.45)] sm:h-64 sm:w-64">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-gold/30 bg-gradient-to-b from-brand-start/25 to-background/60 text-center">
                  <SparkleStar className="mb-2 h-4 w-4 text-gold/80" />
                  <CrescentMoon className="h-12 w-12 text-gold" />
                  <span className="mt-3 font-display text-xs tracking-[0.22em] text-foreground/85 uppercase">
                    {brand.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story, Badges & CTA */}
          <div className="text-center md:col-span-7 md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
              <SparkleStar className="h-3 w-3" />
              <span>About {brand.name}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
              Meet Your Guide
            </h2>

            <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                What began seven years ago as quiet evening tarot spreads for
                close friends grew into a heartfelt sanctuary for clarity and
                reflection.
              </p>
              <p>
                Along the way, pouring botanical soy candles by hand became a
                meditative ritual to help every space feel calm and grounded.
              </p>
              <p>
                Today, {brand.name} pairs compassionate readings with
                small-batch candles and cleansed crystals crafted for your daily
                peace.
              </p>
            </div>

            <p className="mt-3 text-xs tracking-wide text-muted/75">
              Demo content
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground/90"
                >
                  <SparkleStar className="h-3 w-3 text-gold" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={getWhatsAppLink(
                  `Hi ${brand.name}, I would love to connect and learn more about your readings and products.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-gradient inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide text-background shadow-[0_10px_28px_rgba(212,175,55,0.32)] transition-all hover:scale-[1.03] hover:shadow-[0_14px_36px_rgba(212,175,55,0.48)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

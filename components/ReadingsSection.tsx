"use client";

import { useEffect, useRef, useState } from "react";
import { getWhatsAppLink } from "@/lib/contact";
import {
  CrescentMoon,
  SparkleStar,
  TarotCardIcon,
  WhatsAppIcon,
} from "./MysticIcons";

interface ReadingTier {
  name: string;
  price: string;
  duration: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  whatsappMessage: string;
}

const readings: ReadingTier[] = [
  {
    name: "Quick Insight",
    price: "₹299",
    duration: "15 minutes",
    features: ["1 question", "3-card spread"],
    whatsappMessage: "Hi, I want to book the Quick Insight reading",
  },
  {
    name: "Deep Reading",
    price: "₹799",
    duration: "45 minutes",
    featured: true,
    badge: "Most Booked",
    features: [
      "Celtic Cross spread",
      "Love, career and health",
      "Recorded notes sent after",
    ],
    whatsappMessage: "Hi, I want to book the Deep Reading",
  },
  {
    name: "Monthly Guidance",
    price: "₹1,499",
    duration: "60 minutes",
    features: ["12-month forecast", "Follow-up chat for 7 days"],
    whatsappMessage: "Hi, I want to book the Monthly Guidance reading",
  },
];

const topics = ["Love", "Career", "Money", "Health", "Family", "Life Path"];

export function ReadingsSection() {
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
      id="readings"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[360px] w-[680px] -translate-x-1/2 rounded-full bg-brand-start/18 blur-[130px]"
      />

      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {/* Decorative divider with crescent moon */}
        <div className="mx-auto flex max-w-xs items-center justify-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-card text-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <CrescentMoon className="h-4 w-4" />
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        {/* Heading & Subtext */}
        <div className="mx-auto mt-6 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
            Choose Your Reading
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Guidance for love, career and life, delivered over video call or
            chat.
          </p>
        </div>

        {/* 3 Reading Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {readings.map((reading, index) => (
            <article
              key={reading.name}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`mystic-card relative flex flex-col justify-between rounded-2xl p-7 transition-all duration-700 motion-reduce:transform-none motion-reduce:opacity-100 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              } ${
                reading.featured
                  ? "border-gold/65 shadow-[0_18px_52px_-12px_rgba(168,85,247,0.45)]"
                  : ""
              }`}
            >
              {reading.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="gold-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-[11px] font-semibold tracking-wider text-background uppercase shadow-[0_4px_18px_rgba(212,175,55,0.4)]">
                    <SparkleStar className="h-3 w-3" />
                    {reading.badge}
                  </span>
                </div>
              )}

              <div>
                {/* Top row: Tarot card style icon + Duration */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-11 items-center justify-center rounded-xl border border-gold/60 bg-background/80 p-1.5 shadow-[0_0_20px_rgba(109,40,217,0.28)]">
                    <div className="flex h-full w-full items-center justify-center rounded-lg border border-gold/30 text-gold">
                      <TarotCardIcon className="h-6 w-6" />
                    </div>
                  </div>

                  <span className="rounded-full border border-gold/30 bg-background/60 px-3 py-1 text-xs font-medium text-muted">
                    {reading.duration}
                  </span>
                </div>

                {/* Title & Price in gold */}
                <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">
                  {reading.name}
                </h3>
                <p className="mt-2 font-display text-3xl font-bold tracking-wide text-gold">
                  {reading.price}
                </p>

                {/* Feature list with gold stars */}
                <ul className="mt-6 space-y-3 border-t border-gold/15 pt-5">
                  {reading.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <SparkleStar className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book Now CTA */}
              <div className="mt-8">
                <a
                  href={getWhatsAppLink(reading.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                    reading.featured
                      ? "gold-gradient text-background shadow-[0_8px_28px_rgba(212,175,55,0.35)] hover:scale-[1.02] hover:shadow-[0_12px_34px_rgba(212,175,55,0.5)]"
                      : "border border-gold/60 bg-background/60 text-gold hover:border-gold hover:bg-gold hover:text-background"
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Book Now</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* "What can I ask?" topic row */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-gold/20 bg-card/55 px-6 py-5 sm:flex-row sm:flex-wrap sm:gap-4">
          <span className="font-display text-sm font-semibold tracking-wider text-gold uppercase">
            What can I ask?
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {topics.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-background/70 px-3.5 py-1 text-xs font-medium text-muted transition-colors hover:border-gold/60 hover:text-foreground"
              >
                <SparkleStar className="h-2.5 w-2.5 text-gold/80" />
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

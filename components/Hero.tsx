import Link from "next/link";
import { brand } from "@/lib/brand";
import { getWhatsAppLink } from "@/lib/contact";
import { SparkleStar } from "./MysticIcons";

const stars = [
  { top: "10%", left: "6%", size: "h-3 w-3", delay: "0s" },
  { top: "18%", left: "44%", size: "h-2.5 w-2.5", delay: "1.1s" },
  { top: "14%", right: "10%", size: "h-3.5 w-3.5", delay: "0.5s" },
  { top: "55%", left: "4%", size: "h-2 w-2", delay: "2.2s" },
  { bottom: "16%", left: "38%", size: "h-3 w-3", delay: "1.6s" },
  { bottom: "12%", right: "8%", size: "h-2.5 w-2.5", delay: "0.9s" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pb-28 lg:pt-16">
      {/* Deep purple background gradient & gentle glow animations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,_rgba(109,40,217,0.28)_0%,_rgba(18,10,31,0)_65%)]"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -left-24 top-12 -z-10 h-[360px] w-[360px] rounded-full bg-brand-start/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute right-0 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-brand-end/20 blur-[140px]"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Soft twinkling stars */}
      {stars.map((star, idx) => (
        <SparkleStar
          key={idx}
          className={`animate-twinkle pointer-events-none absolute -z-10 text-gold/65 ${star.size}`}
          style={{
            top: star.top,
            bottom: star.bottom,
            left: star.left,
            right: star.right,
            animationDelay: star.delay,
          }}
        />
      ))}

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Copy & CTAs */}
        <div className="text-center lg:col-span-6 lg:text-left">
          {/* Small gold line above headline */}
          <div className="animate-fade-in inline-flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-gold uppercase sm:text-sm">
            <span className="hidden h-px w-6 bg-gold/60 sm:inline-block" />
            <span>Tarot • Candles • Crystals</span>
            <span className="hidden h-px w-6 bg-gold/60 sm:inline-block" />
          </div>

          <h1 className="animate-fade-in-delay-1 mt-5 font-display text-4xl font-semibold leading-[1.12] tracking-wide text-foreground sm:text-5xl lg:text-[3.5rem]">
            Find Clarity.{" "}
            <span className="bg-gradient-to-r from-gold via-[#F3D36B] to-brand-end bg-clip-text text-transparent">
              Light Your Path.
            </span>
          </h1>

          <p className="animate-fade-in-delay-2 mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            Personal tarot readings, hand-poured scented candles and
            energy-charged crystal bracelets.
          </p>

          <div className="animate-fade-in-delay-3 mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href={getWhatsAppLink(
                `Hello ${brand.name}, I would like to book a tarot reading.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-gradient inline-flex w-full items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide text-background shadow-[0_10px_30px_rgba(212,175,55,0.32)] transition-all hover:scale-[1.03] hover:shadow-[0_14px_38px_rgba(212,175,55,0.48)] sm:w-auto"
            >
              Book a Reading
            </a>

            <Link
              href="#shop"
              className="inline-flex w-full items-center justify-center rounded-full border border-gold/65 bg-card/55 px-8 py-3.5 text-sm font-medium tracking-wide text-foreground transition-all hover:border-gold hover:bg-card hover:text-gold sm:w-auto"
            >
              Shop Collection
            </Link>
          </div>

          <p className="animate-fade-in-delay-3 mt-8 text-xs tracking-wide text-muted sm:text-sm">
            Hand-poured candles • Crystal bracelets • Free delivery over ₹999
          </p>
        </div>

        {/* Right Column: Floating Tarot Card Fan, Glowing Candle & Crystal Bracelet */}
        <div className="animate-fade-in-delay-2 relative mx-auto flex h-[360px] w-full max-w-[460px] items-center justify-center sm:h-[420px] lg:col-span-6 lg:max-w-none">
          {/* Central mystic aura behind illustration */}
          <div
            aria-hidden="true"
            className="animate-pulse-glow absolute h-72 w-72 rounded-full bg-gradient-to-tr from-brand-start/35 via-brand-end/25 to-gold/15 blur-[65px] sm:h-80 sm:w-80"
          />

          {/* Subtle celestial ring */}
          <div
            aria-hidden="true"
            className="absolute h-72 w-72 rounded-full border border-gold/20 sm:h-88 sm:w-88"
          />

          {/* Floating Tarot Card Fan */}
          <div className="animate-float-slow relative -mt-8 flex items-center justify-center">
            {/* Left Card */}
            <div className="absolute -left-16 top-4 h-44 w-28 -rotate-16 rounded-2xl border border-gold/45 bg-gradient-to-b from-card to-background p-2.5 shadow-[0_14px_32px_rgba(18,10,31,0.85)] sm:-left-20 sm:h-52 sm:w-32">
              <div className="flex h-full w-full flex-col items-center justify-between rounded-xl border border-gold/25 py-3">
                <SparkleStar className="h-3 w-3 text-gold/70" />
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-10 w-10 text-gold/80"
                  aria-hidden="true"
                >
                  <circle cx="20" cy="20" r="11" stroke="currentColor" strokeWidth="1.2" />
                  <path
                    d="M23 13a8 8 0 1 0 0 14 6.5 6.5 0 0 1 0-14Z"
                    fill="currentColor"
                    fillOpacity="0.3"
                  />
                </svg>
                <span className="font-display text-[9px] tracking-[0.2em] text-gold/80 uppercase">
                  The Moon
                </span>
              </div>
            </div>

            {/* Right Card */}
            <div className="absolute -right-16 top-4 h-44 w-28 rotate-16 rounded-2xl border border-gold/45 bg-gradient-to-b from-card to-background p-2.5 shadow-[0_14px_32px_rgba(18,10,31,0.85)] sm:-right-20 sm:h-52 sm:w-32">
              <div className="flex h-full w-full flex-col items-center justify-between rounded-xl border border-gold/25 py-3">
                <SparkleStar className="h-3 w-3 text-gold/70" />
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-10 w-10 text-gold/80"
                  aria-hidden="true"
                >
                  <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.3" />
                  <path
                    d="M20 7v4M20 29v4M7 20h4M29 20h4M11 11l2.8 2.8M26.2 26.2L29 29M29 11l-2.8 2.8M13.8 26.2L11 29"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-display text-[9px] tracking-[0.2em] text-gold/80 uppercase">
                  The Sun
                </span>
              </div>
            </div>

            {/* Center Hero Card */}
            <div className="relative z-10 h-48 w-32 rounded-2xl border border-gold/75 bg-gradient-to-b from-[#2A184A] via-card to-background p-3 shadow-[0_20px_50px_rgba(109,40,217,0.5)] sm:h-56 sm:w-36">
              <div className="flex h-full w-full flex-col items-center justify-between rounded-xl border border-gold/35 py-3.5">
                <span className="font-display text-[9px] tracking-[0.25em] text-gold uppercase">
                  XVII
                </span>
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  className="h-14 w-14 text-gold"
                  aria-hidden="true"
                >
                  <path
                    d="M24 6L27.6 19.4L41 23L27.6 26.6L24 40L20.4 26.6L7 23L20.4 19.4L24 6Z"
                    fill="currentColor"
                    fillOpacity="0.22"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <circle cx="24" cy="23" r="3" fill="currentColor" />
                </svg>
                <span className="font-display text-[10px] tracking-[0.22em] text-foreground uppercase">
                  The Star
                </span>
              </div>
            </div>
          </div>

          {/* Glowing Scented Candle (Bottom Left) */}
          <div className="animate-float-delayed absolute bottom-4 left-4 z-20 sm:bottom-6 sm:left-8">
            <div className="relative flex flex-col items-center">
              {/* Flame Glow */}
              <div
                aria-hidden="true"
                className="animate-pulse-glow -mb-2 h-10 w-10 rounded-full bg-gold/45 blur-md"
              />
              {/* Candle SVG */}
              <svg
                viewBox="0 0 72 92"
                fill="none"
                className="h-24 w-20 drop-shadow-[0_12px_24px_rgba(18,10,31,0.9)] sm:h-28 sm:w-22"
                aria-hidden="true"
              >
                {/* Flame */}
                <path
                  d="M36 6C41 14 43 20 36 26C29 20 31 14 36 6Z"
                  fill="#FDE68A"
                />
                <path
                  d="M36 12C38.5 16.5 39.5 20 36 24C32.5 20 33.5 16.5 36 12Z"
                  fill="#D4AF37"
                />
                {/* Wick */}
                <path d="M36 26V32" stroke="#D4AF37" strokeWidth="1.5" />
                {/* Vessel */}
                <rect
                  x="14"
                  y="32"
                  width="44"
                  height="52"
                  rx="8"
                  fill="#1E1233"
                  stroke="#D4AF37"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                />
                {/* Wax rim */}
                <ellipse
                  cx="36"
                  cy="35"
                  rx="19"
                  ry="3.5"
                  fill="#6D28D9"
                  fillOpacity="0.45"
                />
                {/* Gold label */}
                <rect
                  x="22"
                  y="48"
                  width="28"
                  height="22"
                  rx="4"
                  fill="#120A1F"
                  stroke="#D4AF37"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <path
                  d="M36 53L37.5 57.5L42 59L37.5 60.5L36 65L34.5 60.5L30 59L34.5 57.5L36 53Z"
                  fill="#D4AF37"
                />
              </svg>
            </div>
          </div>

          {/* Crystal Bracelet (Bottom Right) */}
          <div
            className="animate-float-delayed absolute bottom-4 right-4 z-20 sm:bottom-6 sm:right-8"
            style={{ animationDelay: "0.4s" }}
          >
            <svg
              viewBox="0 0 110 110"
              fill="none"
              className="h-24 w-24 drop-shadow-[0_14px_26px_rgba(109,40,217,0.45)] sm:h-28 sm:w-28"
              aria-hidden="true"
            >
              <circle
                cx="55"
                cy="55"
                r="34"
                stroke="#D4AF37"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              {/* Gemstone beads around ring */}
              <circle cx="55" cy="21" r="7.5" fill="#A855F7" stroke="#F5EFFF" strokeOpacity="0.45" />
              <circle cx="79" cy="31" r="7.5" fill="#D4AF37" stroke="#FDE68A" strokeOpacity="0.6" />
              <circle cx="89" cy="55" r="7.5" fill="#7C3AED" stroke="#F5EFFF" strokeOpacity="0.4" />
              <circle cx="79" cy="79" r="7.5" fill="#C084FC" stroke="#F5EFFF" strokeOpacity="0.45" />
              <circle cx="55" cy="89" r="7.5" fill="#6D28D9" stroke="#D4AF37" strokeOpacity="0.55" />
              <circle cx="31" cy="79" r="7.5" fill="#A855F7" stroke="#F5EFFF" strokeOpacity="0.45" />
              <circle cx="21" cy="55" r="7.5" fill="#D4AF37" stroke="#FDE68A" strokeOpacity="0.6" />
              <circle cx="31" cy="31" r="7.5" fill="#7C3AED" stroke="#F5EFFF" strokeOpacity="0.4" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

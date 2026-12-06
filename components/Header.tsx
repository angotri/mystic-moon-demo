"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { getWhatsAppLink } from "@/lib/contact";
import { CrescentMoon, SparkleStar } from "./MysticIcons";

const navLinks = [
  { href: "#readings", label: "Readings" },
  { href: "#shop", label: "Shop" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  const bookingHref = getWhatsAppLink(
    `Hello ${brand.name}, I would like to book a tarot reading.`
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-gold/25 bg-[#120A1F]/90 backdrop-blur-md shadow-[0_8px_32px_rgba(18,10,31,0.75)]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Left: Brand Name + Gold Crescent Moon */}
          <Link
            href="#"
            className="group flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-90"
          >
            <CrescentMoon className="h-5 w-5 text-gold transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-display text-lg font-semibold tracking-wider sm:text-xl">
              {brand.name}
            </span>
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-muted md:flex lg:gap-8"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-gradient hidden items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-background shadow-[0_0_24px_rgba(212,175,55,0.3)] transition-all hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] md:inline-flex lg:text-sm"
            >
              Book a Reading
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold/35 bg-card/80 text-gold transition-colors hover:border-gold md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setDrawerOpen(false)}
          className={`fixed inset-0 bg-[#120A1F]/75 backdrop-blur-sm transition-opacity duration-300 ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer Panel */}
        <aside
          id="mobile-drawer"
          aria-label="Mobile navigation"
          className={`fixed inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col justify-between border-l border-gold/30 bg-card p-6 shadow-[-12px_0_40px_rgba(18,10,31,0.85)] transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-gold/20 pb-4">
              <div className="flex items-center gap-2">
                <CrescentMoon className="h-5 w-5 text-gold" />
                <span className="font-display text-lg font-semibold tracking-wider text-foreground">
                  {brand.name}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold/30 text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium text-foreground transition-colors hover:bg-background/60 hover:text-gold"
                >
                  <span>{item.label}</span>
                  <SparkleStar className="h-3 w-3 text-gold/50" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-t border-gold/20 pt-5">
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="gold-gradient flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-background shadow-[0_0_24px_rgba(212,175,55,0.35)]"
            >
              Book a Reading
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}

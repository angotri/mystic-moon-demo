import Link from "next/link";
import { brand } from "@/lib/brand";
import { contact } from "@/lib/contact";
import { CrescentMoon } from "./MysticIcons";

const quickLinks = [
  { href: "#readings", label: "Readings" },
  { href: "#shop", label: "Shop" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/25 bg-card/45 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand & Tagline */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-foreground">
              <CrescentMoon className="h-5 w-5 text-gold" />
              <span className="font-display text-lg font-semibold tracking-wider">
                {brand.name}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-muted sm:text-sm">
              Tarot, candles and crystals for a calmer mind.
            </p>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-muted sm:gap-7 sm:text-sm"
          >
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-gold/15 pt-6 text-center text-xs text-muted/85 md:flex md:items-center md:justify-between md:text-left">
          <div className="space-y-1">
            <p>Readings are for guidance and entertainment purposes only.</p>
            <p>
              &copy; 2026 {brand.copyrightHolder}. All rights reserved.
            </p>
          </div>

          <p className="mt-3 md:mt-0">
            Demo site by{" "}
            <a
              href={contact.agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold transition-opacity hover:opacity-80"
            >
              {contact.agencyName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

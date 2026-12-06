import { brand } from "@/lib/brand";
import { contact, getWhatsAppLink } from "@/lib/contact";
import { SparkleStar, WhatsAppIcon } from "./MysticIcons";

export function ContactBanner() {
  return (
    <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl border border-gold/35 bg-card p-8 text-center shadow-[0_20px_60px_-20px_rgba(109,40,217,0.45)] sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-end/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-start/25 blur-[90px]"
          />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-background/60 px-4 py-1 text-xs font-medium tracking-widest text-gold uppercase">
              <SparkleStar className="h-3 w-3" />
              <span>Personal Guidance</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
              Ready to Begin Your Ritual?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Reach out directly on WhatsApp to book a private tarot reading,
              customize a crystal bracelet, or order hand-poured candles from{" "}
              {brand.name}.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              <a
                href={getWhatsAppLink(
                  `Hello ${brand.name}, I would like to connect regarding a reading or order.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mystic-gradient inline-flex items-center gap-3 rounded-full border border-gold/75 px-8 py-4 text-sm font-semibold text-foreground shadow-[0_12px_32px_rgba(109,40,217,0.5)] transition-all hover:scale-[1.02] hover:border-gold sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5 text-gold" />
                <span>Chat on WhatsApp · {contact.whatsappDisplay}</span>
              </a>

              <p className="text-xs text-muted">{brand.locationNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

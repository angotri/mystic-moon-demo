import { brand } from "@/lib/brand";
import { getWhatsAppLink } from "@/lib/contact";
import { WhatsAppIcon } from "./MysticIcons";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppLink(
        `Hello ${brand.name}, I would like to inquire about a reading or order.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="gold-gradient fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full border border-gold/80 text-background shadow-[0_10px_30px_rgba(212,175,55,0.45)] transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-background sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}

export const contact = {
  whatsappNumber: "+917440715167",
  whatsappDisplay: "+91 74407 15167",
  whatsappUrl: "https://wa.me/917440715167",
  email: "hello@mysticmoon.in",
  hours: "Daily 10 AM to 8 PM",
  agencyName: "Sparsh Solutions",
  agencyUrl: "https://sparshsolutions.in",
} as const;

export function getWhatsAppLink(message?: string): string {
  if (!message) {
    return contact.whatsappUrl;
  }
  return `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

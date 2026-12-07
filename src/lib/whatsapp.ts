import { siteConfig } from "./config";

function buildLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp link with a prefilled message naming a specific vehicle. */
export function vehicleEnquiryLink(vehicleName: string): string {
  return buildLink(
    `Hello Polanco Exotic Cars, I'm interested in the ${vehicleName}. Please share more information about its availability and details.`,
  );
}

/** WhatsApp link for visitors who have not chosen a vehicle. */
export function generalEnquiryLink(): string {
  return buildLink(
    "Hello Polanco Exotic Cars, I'd like to know more about the cars you currently have in the showroom.",
  );
}

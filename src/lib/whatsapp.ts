import type { BookingFormValues } from "@/types";

/**
 * Builds a wa.me deep link with a pre-filled, human-readable booking message.
 * This is the lead mechanism for the site — no email/server backend required.
 *
 * @param whatsappNumber International format, digits only, no "+", no spaces. e.g. "919876543210"
 * @param values         Partial booking form values (any field may be empty for a generic CTA).
 * @param businessName   Used in the greeting line.
 * @returns Fully-encoded https://wa.me/... URL safe to pass to window.open / href.
 */
export function buildWhatsAppLink(
  whatsappNumber: string,
  values: Partial<BookingFormValues> = {},
  businessName = "our salon",
): string {
  const num = whatsappNumber.replace(/\D/g, ""); // strip non-digits defensively

  const lines = [
    `Hello ${businessName}! I'd like to book an appointment.`,
    "",
    values.name ? `Name: ${values.name}` : null,
    values.phone ? `Phone: ${values.phone}` : null,
    values.service ? `Service: ${values.service}` : null,
    values.date ? `Preferred Date: ${values.date}` : null,
    values.notes ? `Notes: ${values.notes}` : null,
  ].filter(Boolean) as string[];

  // If no fields were supplied, drop the trailing blank line for a clean greeting.
  const message = lines.length > 2 ? lines.join("\n") : lines[0];

  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

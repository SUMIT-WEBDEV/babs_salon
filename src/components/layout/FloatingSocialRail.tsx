"use client";

import { siteConfig } from "@/lib/siteConfig";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import {
  InstagramIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

/**
 * Right-edge vertical social rail (desktop only).
 * The mobile experience uses MobileBottomBar instead.
 */
export default function FloatingSocialRail() {
  const waLink = buildWhatsAppLink(siteConfig.whatsapp, {}, siteConfig.name);

  const items = [
    {
      label: "Chat on WhatsApp",
      href: waLink,
      external: true,
      Icon: WhatsAppIcon,
    },
    {
      label: "Visit our Instagram",
      href: siteConfig.instagram,
      external: true,
      Icon: InstagramIcon,
    },
    {
      label: "Call us",
      href: `tel:${siteConfig.phoneTel}`,
      external: false,
      Icon: PhoneIcon,
    },
  ];

  return (
    <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex">
      {items.map(({ label, href, external, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="group flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal-soft/80 text-gold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-charcoal hover:shadow-gold"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}

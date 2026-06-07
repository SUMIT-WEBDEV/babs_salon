"use client";

import { siteConfig } from "@/lib/siteConfig";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

/**
 * Sticky bottom action bar — mobile only.
 * The page adds bottom padding (pb-20 md:pb-0) so content is never covered.
 */
export default function MobileBottomBar() {
  const waLink = buildWhatsAppLink(siteConfig.whatsapp, {}, siteConfig.name);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-charcoal-deep/95 backdrop-blur-md md:hidden">
      <div
        className="grid grid-cols-2 gap-px pb-[env(safe-area-inset-bottom)]"
        style={{ background: "var(--color-line)" }}
      >
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="flex items-center justify-center gap-2 bg-charcoal-deep py-4 text-sm font-medium uppercase tracking-widest text-cream transition-colors hover:text-gold"
        >
          <PhoneIcon className="h-5 w-5 text-gold" />
          Call
        </a>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-gold py-4 text-sm font-medium uppercase tracking-widest text-charcoal transition-colors hover:bg-gold-bright"
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

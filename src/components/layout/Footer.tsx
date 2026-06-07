import { siteConfig } from "@/lib/siteConfig";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";
import Wordmark from "@/components/ui/Wordmark";
import {
  InstagramIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export default function Footer() {
  const year = 2026;
  const waLink = buildWhatsAppLink(siteConfig.whatsapp, {}, siteConfig.name);
  const { address } = siteConfig;

  return (
    <footer className="border-t border-line bg-charcoal-deep">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-6">
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.tagline}. Premium beauty, crafted with care for every
              client.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-charcoal"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-charcoal"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`tel:${siteConfig.phoneTel}`}
                aria-label="Call us"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-charcoal"
              >
                <PhoneIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.serviceCategories.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-sm text-muted transition-colors hover:text-cream"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">
              Visit Us
            </h3>
            <address className="mt-4 space-y-3 text-sm not-italic text-muted">
              <p>
                {address.line1}
                {address.line2 ? `, ${address.line2}` : ""}
                <br />
                {address.city}, {address.region} {address.postalCode}
              </p>
              <p>
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="transition-colors hover:text-cream"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-cream"
                >
                  {siteConfig.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="tracking-widest uppercase">Crafted with care</p>
        </div>
      </Container>
    </footer>
  );
}

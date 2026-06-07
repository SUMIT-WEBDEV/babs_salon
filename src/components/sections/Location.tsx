import { siteConfig } from "@/lib/siteConfig";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Placeholder from "@/components/ui/Placeholder";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export default function Location() {
  const { address } = siteConfig;
  const waLink = buildWhatsAppLink(siteConfig.whatsapp, {}, siteConfig.name);

  return (
    <section id="contact" className="bg-charcoal py-[var(--section-y)]">
      <Container>
        <div className="mb-12 max-w-2xl">
          <SectionHeading
            eyebrow="Find Us"
            title="Visit Our"
            scriptWord="Studio"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Details */}
          <Reveal className="flex flex-col gap-6 rounded-card border border-line bg-charcoal-soft p-8 sm:p-10">
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">
                  Address
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/90">
                  {address.line1}
                  {address.line2 ? `, ${address.line2}` : ""}
                  <br />
                  {address.city}, {address.region} {address.postalCode}
                </p>
                <a
                  href={siteConfig.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm text-gold transition-colors hover:text-gold-bright"
                >
                  Get directions →
                </a>
              </div>
            </div>

            <div className="gold-divider" />

            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                <ClockIcon className="h-5 w-5" />
              </span>
              <div className="w-full">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">
                  Opening Hours
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {siteConfig.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex justify-between gap-6 text-sm text-cream/90"
                    >
                      <span className="text-muted">{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="gold-divider" />

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-pill border border-gold/50 px-5 py-3 text-sm font-medium uppercase tracking-widest text-cream transition-colors hover:bg-gold/10"
              >
                <PhoneIcon className="h-4 w-4 text-gold" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-pill bg-gold px-5 py-3 text-sm font-medium uppercase tracking-widest text-charcoal transition-colors hover:bg-gold-bright"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal className="overflow-hidden rounded-card border border-line">
            {siteConfig.mapEmbedSrc ? (
              <iframe
                src={siteConfig.mapEmbedSrc}
                title={`Map showing ${siteConfig.name} location`}
                className="h-full min-h-[20rem] w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <a
                href={siteConfig.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full min-h-[20rem]"
                aria-label="Open location in Google Maps"
              >
                <Placeholder
                  label="Google Map — paste embed src in siteConfig.mapEmbedSrc"
                  aspect="auto"
                  rounded="rounded-none"
                  className="h-full min-h-[20rem] border-0"
                />
              </a>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

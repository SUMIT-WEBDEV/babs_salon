import { siteConfig } from "@/lib/siteConfig";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import {
  ArrowRightIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export default function ContactCTA() {
  const waLink = buildWhatsAppLink(siteConfig.whatsapp, {}, siteConfig.name);

  return (
    <section className="relative overflow-hidden border-y border-line bg-charcoal-deep py-[var(--section-y)]">
      {/* gold ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,106,0.55), transparent 65%)",
        }}
      />
      <Container className="relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-gold">
            It&apos;s Your Time
          </span>
          <h2 className="mt-5 text-4xl leading-tight text-cream sm:text-5xl md:text-6xl">
            Ready to{" "}
            <span className="font-script text-[1.15em] font-normal text-gold">
              Glow
            </span>
            ?
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base text-muted">
            Book your appointment in seconds. We can&apos;t wait to pamper you.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="#booking" size="lg">
              Book Now
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </Button>
            <Button
              href={`tel:${siteConfig.phoneTel}`}
              variant="outline"
              size="lg"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Now
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function WhyUs() {
  return (
    <section id="about" className="bg-charcoal-deep py-[var(--section-y)]">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image side */}
          <Reveal className="relative order-1 lg:order-none">
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[1.6rem] border border-gold/20"
            />
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-card shadow-soft">
              <Image
                src="/interior.webp"
                alt="Warm, elegant interior of the Babs salon studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Copy side */}
          <div>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="The"
              scriptWord={siteConfig.name.split(" ")[0]}
            />
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              We blend artistry, hygiene and genuine care to make every visit
              feel effortless — and every result worth coming back for.
            </p>

            <ul className="mt-8 space-y-6">
              {siteConfig.valueProps.map((v, i) => (
                <Reveal as="li" key={v.title} delay={i * 0.05}>
                  <div className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 font-serif text-sm text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg text-cream">
                        {v.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {v.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            {/* Stat row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              {siteConfig.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-3xl text-gold">{s.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

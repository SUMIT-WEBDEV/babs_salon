"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { fadeUp, staggerParent, viewportOnce } from "@/lib/motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Placeholder from "@/components/ui/Placeholder";
import Button from "@/components/ui/Button";
import {
  FaceIcon,
  HandIcon,
  ScissorsIcon,
  SparkleIcon,
  type IconComp,
} from "@/components/ui/icons";

const iconFor: Record<string, IconComp> = {
  hair: ScissorsIcon,
  makeup: SparkleIcon,
  skin: FaceIcon,
  nails: HandIcon,
};

export default function Services() {
  const reduce = useReducedMotion();
  const Grid = motion.div;
  const gridProps = reduce
    ? {}
    : {
        variants: staggerParent,
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: viewportOnce,
      };

  return (
    <section id="services" className="bg-charcoal py-[var(--section-y)]">
      <Container>
        <div className="mb-12 max-w-2xl">
          <SectionHeading
            eyebrow="Our Services"
            title="Crafted for Your"
            scriptWord="Beauty"
          />
          <p className="mt-5 text-base leading-relaxed text-muted">
            From a fresh cut to a full bridal transformation — every service is
            tailored to you, delivered by specialists who love what they do.
          </p>
        </div>

        <Grid
          {...gridProps}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {siteConfig.serviceCategories.map((s) => {
            const Icon = iconFor[s.id] ?? SparkleIcon;
            const Card = motion.div;
            const cardProps = reduce ? {} : { variants: fadeUp };
            return (
              <Card
                key={s.id}
                {...cardProps}
                className="group flex flex-col overflow-hidden rounded-card border border-line bg-charcoal-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold/60"
              >
                <div className="relative overflow-hidden">
                  {s.image ? (
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      <Image
                        src={s.image}
                        alt={s.imageAlt ?? `${s.name} service`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* darken lower edge so the icon badge reads cleanly */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, transparent 55%, rgba(15,13,11,0.65))",
                        }}
                      />
                    </div>
                  ) : (
                    <Placeholder
                      label={`${s.name} service`}
                      aspect="portrait"
                      rounded="rounded-none"
                      className="border-0 transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-charcoal text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 pt-9">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-serif text-2xl text-cream">{s.name}</h3>
                    {s.priceFrom && (
                      <span className="text-xs uppercase tracking-wider text-gold">
                        from {s.priceFrom}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted">{s.blurb}</p>
                  <ul className="mt-4 space-y-1.5">
                    {s.treatments.map((t) => (
                      <li
                        key={t}
                        className="flex items-center gap-2 text-sm text-cream/80"
                      >
                        <span className="h-1 w-1 rounded-full bg-gold" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#booking"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-widest text-gold transition-colors hover:text-gold-bright"
                  >
                    Book {s.name}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </Card>
            );
          })}
        </Grid>

        <div className="mt-10 flex justify-center">
          <Button href="#booking" variant="outline" size="lg">
            Book an Appointment
          </Button>
        </div>
      </Container>
    </section>
  );
}

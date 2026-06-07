"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { fadeUp, staggerParent, viewportOnce } from "@/lib/motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { StarIcon } from "@/components/ui/icons";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function Testimonials() {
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
    <section className="bg-charcoal py-[var(--section-y)]">
      <Container>
        <div className="mb-12 max-w-2xl">
          <SectionHeading
            eyebrow="Love From Our"
            title="Beautiful"
            scriptWord="Clients"
          />
          <p className="mt-5 text-base text-muted">
            Trusted by {siteConfig.rating.count} happy clients — here&apos;s what
            a few of them had to say.
          </p>
        </div>

        <Grid {...gridProps} className="grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((t, i) => {
            const Card = motion.div;
            const cardProps = reduce ? {} : { variants: fadeUp };
            return (
              <Card
                key={i}
                {...cardProps}
                className="flex flex-col rounded-card border border-line bg-charcoal-soft p-7"
              >
                <span
                  aria-hidden
                  className="font-serif text-5xl leading-none text-gold/40"
                >
                  &ldquo;
                </span>
                <p className="mt-2 flex-1 text-base leading-relaxed text-cream/90">
                  {t.quote}
                </p>
                <div
                  className="mt-5 flex items-center gap-1 text-gold"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <StarIcon key={s} className="h-4 w-4" />
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-line pt-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal font-serif text-sm text-gold">
                    {initials(t.name)}
                  </div>
                  <div>
                    <p className="font-medium text-cream">{t.name}</p>
                    {t.role && (
                      <p className="text-xs uppercase tracking-wider text-muted">
                        {t.role}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </Grid>
      </Container>
    </section>
  );
}

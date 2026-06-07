"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { heroItem, staggerParent } from "@/lib/motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ArrowRightIcon, PhoneIcon, StarIcon } from "@/components/ui/icons";

export default function Hero() {
  const reduce = useReducedMotion();
  // Split the tagline so the configured script word renders in the accent font.
  const headline = siteConfig.tagline.replace(siteConfig.scriptWord, "").trim();

  // Always render motion components; when reduced-motion is on, pass no
  // animation props so they render statically (avoids string|component unions).
  const Parent = motion.div;
  const Item = motion.div;
  const parentProps = reduce
    ? {}
    : { variants: staggerParent, initial: "hidden", animate: "show" };
  const itemProps = reduce ? {} : { variants: heroItem };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-charcoal"
    >
      {/* Background model image — bleeds to top/right, blends into charcoal.
          Full-bleed on mobile; occupies the right portion on desktop. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 1.06 }}
        animate={reduce ? {} : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 lg:left-[32%]"
      >
        <Image
          src="/bgGirl.webp"
          alt="Beautiful client with elegant hair and glowing makeup at our salon"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_18%]"
        />
      </motion.div>

      {/* Desktop: fade the image's left edge into the dark text area */}
      <div
        aria-hidden
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, var(--color-charcoal) 28%, rgba(20,17,14,0.55) 46%, transparent 68%)",
        }}
      />
      {/* Mobile / tablet: dark veil so text stays legible over the photo */}
      <div
        aria-hidden
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,17,14,0.55), rgba(20,17,14,0.86))",
        }}
      />
      {/* Bottom blend into the next section on all sizes */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background: "linear-gradient(180deg, transparent, var(--color-charcoal))",
        }}
      />

      {/* Ambient gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/3 h-[30rem] w-[30rem] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,106,0.4), transparent 65%)",
        }}
      />

      <Container className="relative z-10 pt-28 pb-20 lg:py-32">
        <Parent {...parentProps} className="max-w-xl">
          <Item {...itemProps}>
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-gold">
              Beauty &middot; Confidence &middot; You
            </span>
          </Item>

          <Item {...itemProps}>
            <h1 className="mt-6 text-5xl leading-[1.05] text-cream sm:text-6xl md:text-7xl">
              {headline}{" "}
              <span className="font-script text-[1.15em] font-normal text-gold">
                {siteConfig.scriptWord}
              </span>
            </h1>
          </Item>

          <Item {...itemProps}>
            <p className="mt-7 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Premium hair, makeup, skin &amp; nail artistry in{" "}
              {siteConfig.cityShort}. Step into a world of luxury and
              personalised care — because you deserve nothing but the best.
            </p>
          </Item>

          <Item {...itemProps} className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#booking" size="lg">
              Book Appointment <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button href="#services" variant="outline" size="lg">
              Explore Services
            </Button>
          </Item>

          <Item
            {...itemProps}
            className="mt-9 flex items-center gap-4 text-sm text-muted"
          >
            <span className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </span>
            <span>
              <span className="font-semibold text-cream">
                {siteConfig.rating.stars}
              </span>{" "}
              from {siteConfig.rating.count} happy clients
            </span>
          </Item>

          <Item
            {...itemProps}
            className="mt-6 inline-flex items-center gap-2 text-sm text-muted"
          >
            <PhoneIcon className="h-4 w-4 text-gold" />
            Call now:{" "}
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="font-medium text-cream transition-colors hover:text-gold"
            >
              {siteConfig.phoneDisplay}
            </a>
          </Item>
        </Parent>
      </Container>
    </section>
  );
}

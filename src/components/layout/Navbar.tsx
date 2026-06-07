"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";
import Wordmark from "@/components/ui/Wordmark";
import Button from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const waLink = buildWhatsAppLink(siteConfig.whatsapp, {}, siteConfig.name);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + close on Escape while the mobile drawer is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-line bg-charcoal/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container>
        <nav
          aria-label="Primary"
          className="flex h-20 items-center justify-between"
        >
          <a href="#home" aria-label={`${siteConfig.name} home`}>
            <Wordmark />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 lg:flex">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium uppercase tracking-widest text-cream/80 transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-cream/80 transition-colors hover:text-gold"
            >
              <PhoneIcon className="h-4 w-4 text-gold" />
              {siteConfig.phoneDisplay}
            </a>
            <Button href="#booking" size="md">
              Book Now
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-6 flex-col items-end gap-1.5">
              <span
                className={`h-0.5 bg-gold transition-all duration-300 ${
                  open ? "w-6 translate-y-2 rotate-45" : "w-6"
                }`}
              />
              <span
                className={`h-0.5 bg-gold transition-all duration-300 ${
                  open ? "w-6 opacity-0" : "w-4"
                }`}
              />
              <span
                className={`h-0.5 bg-gold transition-all duration-300 ${
                  open ? "w-6 -translate-y-2 -rotate-45" : "w-5"
                }`}
              />
            </div>
          </button>
        </nav>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden"
          >
            <div className="border-t border-line bg-charcoal/98 backdrop-blur-md">
              <Container className="py-6">
                <ul className="flex flex-col gap-1">
                  {siteConfig.nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block py-3 font-serif text-2xl text-cream transition-colors hover:text-gold"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3">
                  <Button href="#booking" size="lg" className="w-full" >
                    Book Appointment
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      href={`tel:${siteConfig.phoneTel}`}
                      variant="outline"
                      className="w-full"
                    >
                      <PhoneIcon className="h-4 w-4" /> Call
                    </Button>
                    <Button
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      className="w-full"
                    >
                      <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                    </Button>
                  </div>
                </div>
              </Container>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

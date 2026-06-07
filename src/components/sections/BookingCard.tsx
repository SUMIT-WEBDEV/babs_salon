"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { submitLead } from "@/lib/leads";
import type { BookingFormValues } from "@/types";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  ArrowRightIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

const today = () => {
  const d = new Date();
  // Local yyyy-mm-dd for the date input's min.
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
};

const empty: BookingFormValues = {
  name: "",
  phone: "",
  service: "",
  date: "",
  notes: "",
};

export default function BookingCard() {
  const [values, setValues] = useState<BookingFormValues>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});
  const [sent, setSent] = useState(false);

  const update =
    (field: keyof BookingFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setErrors((er) => ({ ...er, [field]: undefined }));
      setSent(false);
    };

  const validate = () => {
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.phone.trim()) next.phone = "Please enter your phone number.";
    if (!values.service) next.service = "Please choose a service.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // 1) Log the lead to the Google Sheet (fire-and-forget, never blocks).
    submitLead(values);
    // 2) Open WhatsApp with the details pre-filled — synchronous so it isn't
    //    caught by popup blockers.
    const url = buildWhatsAppLink(siteConfig.whatsapp, values, siteConfig.name);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const fieldBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 outline-none transition-colors focus:border-gold";

  return (
    <section id="booking" className="bg-charcoal py-[var(--section-y)]">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-card bg-cream-panel shadow-soft">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              {/* Left: pitch */}
              <div className="flex flex-col justify-center gap-5 p-8 sm:p-10 lg:p-12">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-bright">
                  Get Your Glow On
                </span>
                <h2 className="text-3xl leading-tight text-charcoal sm:text-4xl">
                  Book Your Appointment{" "}
                  <span className="font-script text-[1.1em] font-normal text-gold-bright">
                    Today
                  </span>
                </h2>
                <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
                  Tell us what you need and tap a button — your details open
                  straight in WhatsApp so we can confirm your slot in minutes.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-gold">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-charcoal/50">
                      Prefer to talk?
                    </p>
                    <a
                      href={`tel:${siteConfig.phoneTel}`}
                      className="font-serif text-lg text-charcoal transition-colors hover:text-gold-bright"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: form */}
              <div className="bg-white/40 p-8 sm:p-10 lg:p-12">
                <form onSubmit={onSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="bf-name"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal/60"
                      >
                        Your Name
                      </label>
                      <input
                        id="bf-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Doe"
                        value={values.name}
                        onChange={update("name")}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "bf-name-err" : undefined}
                        className={`${fieldBase} ${
                          errors.name ? "border-red-400" : "border-charcoal/15"
                        }`}
                      />
                      {errors.name && (
                        <p id="bf-name-err" className="mt-1 text-xs text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bf-phone"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal/60"
                      >
                        Phone Number
                      </label>
                      <input
                        id="bf-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={values.phone}
                        onChange={update("phone")}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "bf-phone-err" : undefined}
                        className={`${fieldBase} ${
                          errors.phone ? "border-red-400" : "border-charcoal/15"
                        }`}
                      />
                      {errors.phone && (
                        <p id="bf-phone-err" className="mt-1 text-xs text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="bf-service"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal/60"
                      >
                        Service You Need
                      </label>
                      <select
                        id="bf-service"
                        value={values.service}
                        onChange={update("service")}
                        aria-invalid={!!errors.service}
                        aria-describedby={
                          errors.service ? "bf-service-err" : undefined
                        }
                        className={`${fieldBase} ${
                          errors.service ? "border-red-400" : "border-charcoal/15"
                        } ${values.service ? "" : "text-charcoal/40"}`}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {siteConfig.services.map((s) => (
                          <option key={s} value={s} className="text-charcoal">
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="bf-service-err"
                          className="mt-1 text-xs text-red-500"
                        >
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bf-date"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal/60"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="bf-date"
                        type="date"
                        min={today()}
                        value={values.date}
                        onChange={update("date")}
                        className={`${fieldBase} border-charcoal/15 ${
                          values.date ? "" : "text-charcoal/40"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="bf-notes"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal/60"
                    >
                      Notes <span className="normal-case">(optional)</span>
                    </label>
                    <textarea
                      id="bf-notes"
                      rows={2}
                      placeholder="Anything we should know?"
                      value={values.notes}
                      onChange={update("notes")}
                      className={`${fieldBase} resize-none border-charcoal/15`}
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-pill bg-charcoal px-6 py-3.5 text-sm font-medium uppercase tracking-widest text-cream transition-all duration-300 hover:bg-gold hover:text-charcoal hover:shadow-gold"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Book on WhatsApp
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                    <a
                      href={`tel:${siteConfig.phoneTel}`}
                      className="inline-flex items-center justify-center gap-2 rounded-pill border border-charcoal/20 px-6 py-3.5 text-sm font-medium uppercase tracking-widest text-charcoal transition-colors hover:border-gold-bright hover:text-gold-bright"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      Call
                    </a>
                  </div>
                  {sent ? (
                    <p
                      role="status"
                      className="flex items-center gap-2 rounded-xl bg-green-600/10 px-4 py-2.5 text-sm font-medium text-green-700"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Request sent! We&apos;ve saved your details and opened
                      WhatsApp to confirm.
                    </p>
                  ) : (
                    <p className="pt-1 text-center text-xs text-charcoal/50 sm:text-left">
                      No spam — your request reaches us instantly on WhatsApp.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

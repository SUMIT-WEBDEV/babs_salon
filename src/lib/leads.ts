import type { BookingFormValues } from "@/types";
import { siteConfig } from "./siteConfig";

/**
 * Logs a booking lead to the configured Google Sheet (via a Google Apps Script
 * Web App endpoint). Fire-and-forget by design:
 *   - It must NEVER block or delay opening WhatsApp.
 *   - Apps Script web apps don't send CORS headers, so we use mode:"no-cors"
 *     with a text/plain body (avoids a CORS preflight). The response is opaque,
 *     which is fine — we don't need to read it.
 *   - `keepalive` lets the request finish even as a new (WhatsApp) tab opens.
 *
 * Configure the endpoint via either:
 *   - env var  NEXT_PUBLIC_LEAD_SHEET_URL   (recommended for Vercel), or
 *   - siteConfig.sheetEndpoint              (edit one file)
 * See google-sheet/SETUP.md for the one-time setup.
 */
export function submitLead(values: BookingFormValues): void {
  const endpoint =
    process.env.NEXT_PUBLIC_LEAD_SHEET_URL || siteConfig.sheetEndpoint;

  if (!endpoint) return; // not configured yet — silently skip

  try {
    // URL-encoded body: a CORS-safelisted content type (no preflight) that
    // both the n8n webhook and a Google Apps Script endpoint parse natively.
    const params = new URLSearchParams({
      name: values.name,
      phone: values.phone,
      service: values.service,
      date: values.date,
      notes: values.notes ?? "",
      source: "Website booking form",
    });
    void fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      keepalive: true,
      body: params.toString(),
    }).catch(() => {
      /* swallow — logging must never break the booking flow */
    });
  } catch {
    /* ignore */
  }
}

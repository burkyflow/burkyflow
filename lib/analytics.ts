import { site } from "@/lib/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// The Google tag command queue: gtag.js reads `arguments` objects (not arrays)
// from the dataLayer, so this has to be a plain function, not an arrow.
// The parameters are only there for type checking; `arguments` carries them.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._command: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/**
 * Records a visitor action in Google Analytics.
 *
 * It is pushed twice to the dataLayer:
 * 1. As a plain `{ event }` object, for a Tag Manager trigger if one is added.
 * 2. As a Google tag "event" command, which the Google tag that Tag Manager
 *    loads sends straight to GA4. Tested on the live site on Dec 22, 2026.
 *    This is what records the event today, because the Tag Manager container
 *    has no GA4 Event tag for it.
 *
 * If a GA4 Event tag for these events is ever added in Tag Manager, remove step
 * 2, or each event will be counted twice.
 */
export function trackEvent(name: string, params: Record<string, string | undefined> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
  gtag("event", name, { ...params, send_to: site.gaMeasurementId });
}

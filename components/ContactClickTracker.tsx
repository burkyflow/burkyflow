"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// Sends "phone_click" and "email_click" to Google Analytics (see
// lib/analytics.ts) when a visitor taps a tel: or mailto: link anywhere on the
// site. Only the link type and the page are sent, never
// the number or address itself.
export function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const event = href.startsWith("tel:")
        ? "phone_click"
        : href.startsWith("mailto:")
          ? "email_click"
          : null;
      if (!event) return;
      trackEvent(event, { link_page: window.location.pathname });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

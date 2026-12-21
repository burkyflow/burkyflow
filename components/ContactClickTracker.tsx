"use client";

import { useEffect } from "react";

// Sends "phone_click" and "email_click" to the dataLayer when a visitor taps a
// tel: or mailto: link anywhere on the site, so Google Tag Manager can pass
// them to Google Analytics. Only the link type and the page are sent, never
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
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, link_page: window.location.pathname });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

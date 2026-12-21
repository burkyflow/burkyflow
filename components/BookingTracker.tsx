"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const bookingOrigin = new URL(site.booking.src).origin;
const calendarId = site.booking.src.split("/").pop();

const metaPixelOptions = site.metaPixelTestEventCode
  ? { test_event_code: site.metaPixelTestEventCode }
  : undefined;

// Reads the messages the GoHighLevel calendar posts to this page and turns two
// of them into analytics events (Google Tag Manager picks them up from the
// dataLayer). Checked against a real booking on Dec 22, 2026:
// - ["set-sticky-contacts", "_ud", ...] when the visitor submits their details
//   (it carries their name, email, and phone, none of which is passed on);
// - ["msgsndr-booking-complete", { calendarId }] when the meeting is booked.
// Each event fires at most once per page view. A booking is also sent to the
// Meta Pixel as "Schedule" on pages where the pixel is loaded.
export function BookingTracker() {
  useEffect(() => {
    const sent = new Set<string>();

    const send = (event: string, metaEvent?: string) => {
      if (sent.has(event)) return;
      sent.add(event);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event,
        booking_calendar: calendarId,
        booking_page: window.location.pathname,
      });
      if (metaEvent && window.fbq) {
        if (metaPixelOptions) window.fbq("track", metaEvent, {}, metaPixelOptions);
        else window.fbq("track", metaEvent);
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== bookingOrigin || !Array.isArray(e.data)) return;
      const [type, detail] = e.data as [unknown, unknown];
      if (type === "msgsndr-booking-complete") {
        send("book_call", "Schedule");
      } else if (type === "set-sticky-contacts" && detail === "_ud") {
        send("booking_details_submitted");
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return null;
}

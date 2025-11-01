"use client";

import { track } from "@vercel/analytics/react";

export type AnalyticsEventName =
  | "cta_doc_click"
  | "cta_github_click"
  | "cta_premium_lead"
  | "cta_install_copy";

export interface AnalyticsPayload {
  eventName: AnalyticsEventName;
  persona?: "student" | "professor" | "developer";
  ctaVariant?: string;
  metadata?: Record<string, string | number>;
}

function sendToGtag(payload: AnalyticsPayload) {
  if (typeof window === "undefined") {
    return;
  }

  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (!gtag) {
    return;
  }

  gtag("event", payload.eventName, {
    persona: payload.persona,
    cta_variant: payload.ctaVariant,
    ...payload.metadata
  });
}

export function trackEvent(payload: AnalyticsPayload) {
  track(payload.eventName, {
    persona: payload.persona,
    ctaVariant: payload.ctaVariant,
    ...payload.metadata
  });

  sendToGtag(payload);
}

export interface WebVitalsMetric {
  name: string;
  id: string;
  value: number;
  label: "web-vital" | "custom";
}

export async function reportWebVitals(metric: WebVitalsMetric) {
  if (process.env.NEXT_PUBLIC_SITE_URL === "") {
    return;
  }

  try {
    await fetch("/api/vitals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(metric)
    });
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Failed to report web vital", error);
    }
  }
}

"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { SITE_HOST, SITE_ORIGIN } from "@/lib/seo";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const preferenceKey = "novaverse-analytics-consent";
const preferenceEvent = "novaverse:analytics-consent";
let configured = false;

type AnalyticsWindow = Window & { dataLayer?: unknown[] };

function canConfigure() {
  return !!measurementId && /^G-[A-Z0-9]+$/.test(measurementId) && location.hostname === SITE_HOST;
}

function consent() {
  try {
    return canConfigure() && localStorage.getItem(preferenceKey) === "granted";
  } catch {
    return false;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener(preferenceEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(preferenceEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

const tag: (...args: unknown[]) => void = function () {
  const analyticsWindow = window as AnalyticsWindow;
  // Google tags process the arguments object as a command in dataLayer.
  // eslint-disable-next-line prefer-rest-params
  (analyticsWindow.dataLayer ??= []).push(arguments);
};

export function trackAnalytics(event: string, fields?: Record<string, string>) {
  if (configured && consent()) tag("event", event, fields ?? {});
}

export function Analytics() {
  const path = usePathname();
  const enabled = useSyncExternalStore(subscribe, consent, () => false);
  const previousPath = useRef("");

  useEffect(() => {
    if (!measurementId || !canConfigure()) return;
    const publicPage = /^\/(?:about|services|events|partners|blogs(?:\/[^/]+)?|contact|privacy-policy|terms-of-service)?$/.test(path);
    Reflect.set(window, `ga-disable-${measurementId}`, !(enabled && publicPage));
    if (!enabled || !publicPage) return;

    if (!configured) {
      tag("js", new Date());
      tag("config", measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      script.async = true;
      script.referrerPolicy = "no-referrer";
      document.head.append(script);
      configured = true;
    }

    if (previousPath.current !== path) {
      const referrer = previousPath.current
        ? new URL(previousPath.current, SITE_ORIGIN).href
        : document.referrer && new URL(document.referrer).origin;
      tag("set", { page_location: new URL(path, SITE_ORIGIN).href, page_referrer: referrer });
      tag("event", "page_view");
      previousPath.current = path;
    }

    function trackClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);
      const linkedEvent = link.dataset.analyticsEvent;
      if (linkedEvent) trackAnalytics(linkedEvent);
      if (url.protocol === "https:" && url.hostname !== SITE_HOST) {
        trackAnalytics("outbound_click", { link_domain: url.hostname });
      }
    }
    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, [enabled, path]);

  return null;
}

export function AnalyticsPreference() {
  const ready = useSyncExternalStore(subscribe, canConfigure, () => false);
  const enabled = useSyncExternalStore(subscribe, consent, () => false);
  if (!ready) return null;

  return (
    <article className="rounded-lg border border-white/15 bg-white/[.04] p-6 md:p-8">
      <h2 className="mb-3 font-heading text-xl font-black uppercase">Optional analytics</h2>
      <p className="mb-4 text-white/70">Google Analytics measures visits and site interactions when you enable it. Your choice applies to this browser.</p>
      <button className="rounded-full border border-white/30 px-5 py-2" type="button" aria-pressed={enabled} onClick={() => {
        try {
          localStorage.setItem(preferenceKey, enabled ? "denied" : "granted");
          if (enabled && measurementId) Reflect.set(window, `ga-disable-${measurementId}`, true);
          window.dispatchEvent(new Event(preferenceEvent));
        } catch {
          // Analytics stays disabled when browser storage is unavailable.
        }
      }}>
        {enabled ? "Disable analytics" : "Enable analytics"}
      </button>
    </article>
  );
}

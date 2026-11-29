import { getCookieConsent } from "../lib/cookie-consent"
import { clearSiteAnalyticsSession, trackSiteEvent } from "../lib/site-analytics"
import { normalizeSiteAnalyticsTarget } from "../../supabase/functions/_shared/siteAnalyticsContract"

let injected = false
let google: typeof import("../lib/google-analytics") | undefined

export async function syncHomeAnalytics() {
  if (!getCookieConsent()?.analytics) {
    clearSiteAnalyticsSession()
    google?.googleAnalytics.syncConsent()
    return
  }
  google ??= await import("../lib/google-analytics")
  google.googleAnalytics.syncConsent()
  void google.googleAnalytics.pageView("/")
  if (!injected) {
    const { inject } = await import("@vercel/analytics")
    if (!getCookieConsent()?.analytics) return
    inject({ mode: "production", beforeSend: (event) => getCookieConsent()?.analytics ? event : null })
    injected = true
  }
  await trackSiteEvent({ eventName: "page_view", pagePath: "/" })
}

export function trackHomeClick(target: string | undefined) {
  const allowed = normalizeSiteAnalyticsTarget(target)
  if (allowed) void trackSiteEvent({ eventName: "cta_click", target: allowed })
}

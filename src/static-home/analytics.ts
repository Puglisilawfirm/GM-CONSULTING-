import { getCookieConsent } from "../lib/cookie-consent"
import { clearSiteAnalyticsSession, trackSiteEvent } from "../lib/site-analytics"
import { normalizeSiteAnalyticsTarget } from "../../supabase/functions/_shared/siteAnalyticsContract"

let injected = false

export async function syncHomeAnalytics() {
  if (!getCookieConsent()?.analytics) {
    clearSiteAnalyticsSession()
    return
  }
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

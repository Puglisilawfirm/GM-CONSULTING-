import { getCookieConsent } from "./cookie-consent"
import { createGoogleAnalytics } from "./google-analytics-core"
import { insights } from "./insights"
import { solutionLandings } from "./landings/solutions"

export const GA4_MEASUREMENT_ID = "G-E61YCG4SYR"
const paths = new Set([
  "/", "/accessibilita", "/azienda", "/metodo", "/soluzioni", "/rassegna",
  "/aree-di-intervento", "/assessment", "/assessment/inviato", "/compliance",
  "/compliance-suite", "/compliance-suite/inviato", "/convenzione-studio",
  "/insights", "/nis2", "/nis2/calcolatore", "/note-legali",
  "/protocollo-23", "/protocollo-23/inviato",
  ...insights.map(entry => "/insights/" + entry.slug),
  ...solutionLandings.map(entry => "/soluzioni/" + entry.slug),
])
export const isGoogleAnalyticsPublicPath = (path: string) => paths.has(path)
export const googleAnalytics = createGoogleAnalytics({
  measurementId: GA4_MEASUREMENT_ID, cookieDomain: "gmconsulting.one", title: "GM Consulting",
  hasConsent: () => getCookieConsent()?.analytics === true,
  isPublicPath: isGoogleAnalyticsPublicPath,
})
export async function trackGoogleContactSuccess(form: "assessment" | "compliance_suite" | "protocollo_23") {
  try { return await googleAnalytics.contactSuccess(form, crypto.randomUUID()) }
  catch { return false }
}

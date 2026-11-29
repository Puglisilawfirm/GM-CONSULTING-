type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}
export interface GoogleAnalyticsOptions {
  measurementId: string
  cookieDomain: string
  title: string
  hasConsent: () => boolean
  isPublicPath: (path: string) => boolean
  view?: Window
}
const adDenied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }
const formIds = new Set(["assessment", "compliance_suite", "protocollo_23", "meeting_request", "guide_request"])
const scriptId = "consent-google-analytics"

/** One consent boundary for static pages and SPA pages. Never pass form data here. */
export function createGoogleAnalytics(options: GoogleAnalyticsOptions) {
  const view = (options.view ?? (typeof window === "undefined" ? undefined : window)) as AnalyticsWindow | undefined
  let generation = 0
  let initialized = false
  let loaded = false
  let ready: Promise<boolean> | undefined
  let cancel: (() => void) | undefined
  let lastPage = ""
  let campaign = new URLSearchParams()
  let debug = false
  const pendingPages = new Set<string>()
  const counted = new Set<string>()
  const permitted = () => {
    try { return !!view && options.hasConsent() && options.isPublicPath(view.location.pathname) }
    catch { return false }
  }
  const clearCookies = () => {
    if (!view) return
    for (const item of view.document.cookie.split(";")) {
      const name = item.trim().split("=", 1)[0]
      if (name !== "_ga" && !name.startsWith("_ga_")) continue
      for (const domain of Array.from(new Set(["", view.location.hostname, "." + options.cookieDomain]))) {
        view.document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax" + (domain ? "; Domain=" + domain : "")
      }
    }
  }
  function syncConsent() {
    if (!view) return
    const enabled = permitted()
    ;(view as unknown as Record<string, unknown>)["ga-disable-" + options.measurementId] = !enabled
    if (view.gtag) view.gtag("consent", "update", { ...adDenied, analytics_storage: enabled ? "granted" : "denied" })
    if (enabled) return
    generation++
    cancel?.()
    view.document.getElementById(scriptId)?.remove()
    campaign = new URLSearchParams()
    debug = false
    lastPage = ""
    pendingPages.clear()
    counted.clear()
    clearCookies()
  }
  const context = (path: string) => {
    if (!view || !options.isPublicPath(path)) return undefined
    const query = new URLSearchParams(view.location.search)
    const incoming = new URLSearchParams()
    for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
      const value = query.get(key)
      if (value && /^[a-z0-9_-]{1,100}$/i.test(value)) incoming.set(key, value)
    }
    if (incoming.size) campaign = incoming
    if (query.get("ga_debug") === "1") debug = true
    let referrer = ""
    try { referrer = view.document.referrer ? new URL(view.document.referrer).origin : "" } catch { /* omit */ }
    return {
      page_location: view.location.origin + path + (campaign.size ? "?" + campaign : ""),
      page_referrer: referrer, page_title: view.document.title.trim().slice(0, 200) || options.title,
      ...(debug ? { debug_mode: true } : {}),
    }
  }
  const load = (page: Record<string, unknown>): Promise<boolean> => {
    if (!view || !permitted()) return Promise.resolve(false)
    syncConsent()
    view.dataLayer ??= []
    // Preserve Google's documented command queue representation.
    // eslint-disable-next-line prefer-rest-params
    view.gtag ??= function () { view.dataLayer!.push(arguments) }
    view.gtag("set", page)
    if (!initialized) {
      view.gtag("consent", "default", { ...adDenied, analytics_storage: "denied" })
      view.gtag("set", "ads_data_redaction", true)
      view.gtag("consent", "update", { ...adDenied, analytics_storage: "granted" })
      view.gtag("js", new Date())
      view.gtag("config", options.measurementId, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        cookie_expires: 5184000, cookie_update: false,
      })
      initialized = true
    }
    if (loaded) return Promise.resolve(true)
    if (ready) return ready
    ready = new Promise(resolve => {
      const script = view.document.createElement("script")
      script.id = scriptId
      script.async = true
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + options.measurementId
      let settled = false
      const finish = (ok: boolean) => {
        if (settled) return
        settled = true
        view.clearTimeout(timer)
        script.onload = null
        script.onerror = null
        cancel = undefined
        loaded = ok
        if (!ok) { script.remove(); ready = undefined }
        resolve(ok)
      }
      const timer = view.setTimeout(() => finish(false), 2500)
      script.onload = () => finish(permitted())
      script.onerror = () => finish(false)
      cancel = () => finish(false)
      view.document.head.appendChild(script)
    })
    return ready
  }
  async function pageView(path: string): Promise<boolean> {
    try {
      if (!permitted()) { syncConsent(); return false }
      const page = context(path)
      if (!page || lastPage === page.page_location || pendingPages.has(page.page_location)) return false
      const epoch = generation
      pendingPages.add(page.page_location)
      try {
        if (!await load(page) || !permitted() || epoch !== generation) return false
        view!.gtag?.("event", "page_view", { ...page, send_to: options.measurementId })
        lastPage = page.page_location
        return true
      } finally { pendingPages.delete(page.page_location) }
    } catch { return false }
  }
  async function contactSuccess(formId: string, requestId: string): Promise<boolean> {
    try {
      if (!view || !requestId || !formIds.has(formId) || !permitted()) { syncConsent(); return false }
      const page = context(view.location.pathname)
      const epoch = generation
      if (!page || !await load(page) || !permitted() || epoch !== generation || counted.has(requestId)) return false
      counted.add(requestId)
      // Resolve promptly even when Google is unavailable; navigation must still work.
      await new Promise<void>(resolve => {
        const timer = view.setTimeout(resolve, 700)
        view.gtag?.("event", "generate_lead", {
          ...page, form_id: formId, send_to: options.measurementId,
          event_callback: () => { view.clearTimeout(timer); resolve() },
          event_timeout: 700,
        })
      })
      return true
    } catch { return false }
  }
  return { syncConsent, pageView, contactSuccess }
}

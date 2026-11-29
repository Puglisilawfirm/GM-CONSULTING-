"use client"
import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { COOKIE_CONSENT_CHANGED_EVENT } from "@/lib/cookie-consent"
import { googleAnalytics } from "@/lib/google-analytics"

export function GoogleAnalytics() {
  const pathname = usePathname()
  useEffect(() => {
    const sync = () => {
      googleAnalytics.syncConsent()
      void googleAnalytics.pageView(pathname)
    }
    sync()
    window.addEventListener(COOKIE_CONSENT_CHANGED_EVENT, sync)
    return () => window.removeEventListener(COOKIE_CONSENT_CHANGED_EVENT, sync)
  }, [pathname])
  return null
}

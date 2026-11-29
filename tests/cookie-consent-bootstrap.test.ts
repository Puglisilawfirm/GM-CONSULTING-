import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { runInNewContext } from "node:vm"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { CookieBanner } from "../src/components/CookieBanner"
import {
  COOKIE_CONSENT_VERSION,
  getCookieConsentBootstrapScript,
  parseCookieConsentValue,
} from "../src/lib/cookie-consent"

function runBootstrap(cookie: string) {
  const attributes = new Map<string, string>()
  runInNewContext(getCookieConsentBootstrapScript(), {
    document: {
      cookie,
      documentElement: { setAttribute: (key: string, value: string) => attributes.set(key, value) },
    },
  })
  return attributes.get("data-gm-consent-current") === "true"
}

describe("pre-paint cookie preference", () => {
  const now = Date.now()
  const current = { technical: true, analytics: false, profiling: false, timestamp: now - 1000, version: COOKIE_CONSENT_VERSION }
  const cookie = (raw: string) => `other=x; GM_COOKIE_CONSENT=${encodeURIComponent(raw)}; after=y`

  it("includes the notice and all three choices in the initial server HTML", () => {
    const html = renderToStaticMarkup(createElement(CookieBanner))
    assert.match(html, /data-gm-cookie-banner/)
    for (const label of ["Accetta tutti", "Rifiuta tutti", "Personalizza"]) assert.ok(html.includes(label))
  })

  it("respects both a current rejection and an acceptance", () => {
    assert.equal(runBootstrap(cookie(JSON.stringify(current))), true)
    assert.equal(runBootstrap(cookie(JSON.stringify({ ...current, analytics: true }))), true)
  })

  it("leaves the banner visible for missing, malformed, expired and old preferences", () => {
    for (const value of [
      "", "{bad json", JSON.stringify({ ...current, timestamp: now - 16_000_000_000 }),
      JSON.stringify({ ...current, timestamp: now + 100_000 }),
      JSON.stringify({ ...current, version: "1.0" }),
      JSON.stringify({ ...current, version: "2.0", analytics: true }),
      JSON.stringify({ ...current, technical: false }),
      JSON.stringify({ ...current, analytics: "yes" }),
    ]) {
      assert.equal(runBootstrap(cookie(value)), false)
      assert.equal(parseCookieConsentValue(value, now), null)
    }
    assert.equal(runBootstrap(""), false)
    assert.equal(runBootstrap("GM_COOKIE_CONSENT=%not-encoded"), false)
  })

  it("does not interpret saved content as executable code", () => {
    assert.equal(runBootstrap(cookie(JSON.stringify({ ...current, timestamp: "document.compromised=true" }))), false)
  })
})

import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { JSDOM } from "jsdom"
import { createGoogleAnalytics } from "../src/lib/google-analytics-core"

function setup() {
  const dom = new JSDOM("<!doctype html><html><head></head><body></body></html>", {
    url: "https://www.example.test/assessment?utm_source=chatgpt&utm_medium=paid&utm_campaign=collaudo_ga4&email=private%40example.test&ga_debug=1#private",
    referrer: "https://referrer.test/private?email=private",
  })
  const win = dom.window as unknown as Window
  let consent = false
  const api = createGoogleAnalytics({
    measurementId: "G-TEST123", cookieDomain: "example.test", title: "Public site",
    hasConsent: () => consent, isPublicPath: path => ["/", "/assessment", "/thanks"].includes(path),
    view: win,
  })
  const calls = () => (win as unknown as {dataLayer?: Array<ArrayLike<unknown>>}).dataLayer?.map(c => Array.from(c)) ?? []
  const events = () => calls().filter(c => c[0] === "event")
  const load = () => dom.window.document.querySelector<HTMLScriptElement>("#consent-google-analytics")!.dispatchEvent(new dom.window.Event("load"))
  return {dom, api, calls, events, load, allow: (value: boolean) => { consent = value; api.syncConsent() }}
}

describe("consent-gated Google Analytics", () => {
  it("does not load Google or queue events before consent or after refusal", async () => {
    const e = setup()
    assert.equal(await e.api.pageView("/assessment"), false)
    assert.equal(await e.api.contactSuccess("assessment", "test"), false)
    assert.equal(e.dom.window.document.querySelector("script"), null)
    assert.deepEqual(e.calls(), [])
    e.dom.window.close()
  })
  it("sends only public URLs, approved UTM slugs and an origin-only referrer", async () => {
    const e = setup(); e.allow(true)
    const sent = e.api.pageView("/assessment"); e.load()
    assert.equal(await sent, true)
    const payload = e.events()[0][2] as Record<string, unknown>
    assert.equal(payload.page_location, "https://www.example.test/assessment?utm_source=chatgpt&utm_medium=paid&utm_campaign=collaudo_ga4")
    assert.equal(payload.page_referrer, "https://referrer.test")
    assert.equal(JSON.stringify(e.calls()).includes("private"), false)
    const config = e.calls().find(c => c[0] === "config")![2] as Record<string, unknown>
    assert.equal(config.send_page_view, false)
    assert.equal(config.allow_google_signals, false)
    assert.equal(config.allow_ad_personalization_signals, false)
    assert.equal(config.cookie_expires, 5184000)
    assert.equal(config.cookie_update, false)
    assert.ok(e.calls().some(c => c[0] === "consent" && JSON.stringify(c).includes('"ad_storage":"denied"')))
    e.dom.window.close()
  })
  it("deduplicates pending page views and successful contacts without sending request IDs", async () => {
    const e = setup(); e.allow(true)
    const p1 = e.api.pageView("/assessment")
    const p2 = e.api.pageView("/assessment")
    e.load(); await Promise.all([p1,p2])
    assert.equal(e.events().length, 1)
    await e.api.contactSuccess("assessment", "opaque-private-request-id")
    await e.api.contactSuccess("assessment", "opaque-private-request-id")
    assert.equal(e.events().filter(c => c[1] === "generate_lead").length, 1)
    assert.equal(JSON.stringify(e.calls()).includes("opaque-private-request-id"), false)
    e.dom.window.close()
  })
  it("cancels an in-flight load on withdrawal and clears Google cookies", async () => {
    const e = setup(); e.allow(true)
    const sent = e.api.contactSuccess("assessment", "request")
    e.dom.window.document.cookie = "_ga=value; Path=/; Domain=example.test"
    e.dom.window.document.cookie = "_ga_TEST123=value; Path=/; Domain=example.test"
    e.allow(false)
    assert.equal(await sent, false)
    assert.equal(e.dom.window.document.querySelector("script"), null)
    assert.equal(e.dom.window.document.cookie.includes("_ga"), false)
    assert.equal(e.events().length, 0)
    e.dom.window.close()
  })
  it("rejects private paths and arbitrary form labels", async () => {
    const e = setup(); e.allow(true)
    assert.equal(await e.api.pageView("/dashboard/customer"), false)
    assert.equal(await e.api.contactSuccess("private@email.test", "request"), false)
    assert.equal(e.dom.window.document.querySelector("script"), null)
    e.dom.window.close()
  })
  it("fails closed after a network error and permits a later retry", async () => {
    const e = setup(); e.allow(true)
    const sent = e.api.pageView("/assessment")
    e.dom.window.document.querySelector("script")!.dispatchEvent(new e.dom.window.Event("error"))
    assert.equal(await sent, false)
    const retry = e.api.pageView("/assessment")
    e.load(); assert.equal(await retry, true)
    e.dom.window.close()
  })
  it("reads the actual public page title for each navigation", async () => {
    const e = setup(); e.allow(true)
    e.dom.window.document.title = "Assessment | Public site"
    const first = e.api.pageView("/assessment"); e.load(); await first
    assert.equal((e.events()[0][2] as Record<string, unknown>).page_title, "Assessment | Public site")
    e.dom.window.history.pushState({}, "", "/thanks")
    e.dom.window.document.title = "Request received | Public site"
    await e.api.pageView("/thanks")
    assert.equal((e.events()[1][2] as Record<string, unknown>).page_title, "Request received | Public site")
    e.dom.window.close()
  })
  it("preserves campaign context on SPA navigation but drops arbitrary query values", async () => {
    const e = setup(); e.allow(true)
    const sent = e.api.pageView("/assessment"); e.load(); await sent
    e.dom.window.history.pushState({}, "", "/thanks?email=secret&token=secret")
    await e.api.pageView("/thanks")
    assert.equal((e.events()[1][2] as Record<string, unknown>).page_location,
      "https://www.example.test/thanks?utm_source=chatgpt&utm_medium=paid&utm_campaign=collaudo_ga4")
    e.dom.window.close()
  })
})

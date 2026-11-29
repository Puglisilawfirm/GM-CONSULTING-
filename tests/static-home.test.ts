import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { JSDOM } from "jsdom"
import { CookieBanner } from "../src/components/CookieBanner"
import { SiteHeader } from "../src/components/site-header"
import { BannerProdottiAnimato } from "../src/components/banner-prodotti-animato"
import { NewsletterSignup } from "../src/components/newsletter/NewsletterSignup"
import { getCookieConsent } from "../src/lib/cookie-consent"
import { mountStaticHome } from "../src/static-home/client"

function setup(fetcher: typeof fetch = async () => { throw new Error("Unexpected network request") }) {
  const headerClosed = renderToStaticMarkup(createElement(SiteHeader))
  const headerOpen = new JSDOM(renderToStaticMarkup(createElement<{ initialDrawerOpen?: boolean }>(SiteHeader, { initialDrawerOpen: true })))
  const closedHeader = new JSDOM(headerClosed)
  const openIcon = closedHeader.window.document.querySelector("[data-static-mobile-toggle] svg")!.outerHTML
  closedHeader.window.close()
  const templates = `<template id="gm-cookie-preferences">${renderToStaticMarkup(createElement<{ initialPreferences?: boolean }>(CookieBanner, { initialPreferences: true }))}</template>
    <template id="gm-mobile-menu">${headerOpen.window.document.querySelector("[data-static-mobile-menu]")!.outerHTML}</template>
    <template id="gm-menu-close-icon">${headerOpen.window.document.querySelector("[data-static-mobile-toggle] svg")!.outerHTML}</template>
    <template id="gm-menu-open-icon">${openIcon}</template>`
  const html = `${headerClosed}${renderToStaticMarkup(createElement(BannerProdottiAnimato))}${renderToStaticMarkup(createElement(NewsletterSignup, { source: "footer", variant: "footer" }))}<button data-action="open-preferences">Cookie preferences</button>${renderToStaticMarkup(createElement(CookieBanner))}${templates}`
  const dom = new JSDOM(`<!doctype html><html><body>${html}</body></html>`, { url: "https://www.gmconsulting.one/" })
  const descriptors = new Map<string, PropertyDescriptor | undefined>()
  for (const [key, value] of Object.entries({ document: dom.window.document, window: dom.window, CustomEvent: dom.window.CustomEvent })) {
    descriptors.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { value, configurable: true, writable: true })
  }
  const changes: boolean[] = []
  const stop = mountStaticHome(dom.window.document, { fetcher, consentChanged: () => changes.push(getCookieConsent()?.analytics === true) })
  headerOpen.window.close()
  return {
    document: dom.window.document,
    window: dom.window,
    changes,
    dispose() {
      stop()
      dom.window.close()
      for (const [key, descriptor] of Array.from(descriptors)) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor)
        else Reflect.deleteProperty(globalThis, key)
      }
    },
  }
}

function click(doc: Document, selector: string) { doc.querySelector<HTMLElement>(selector)!.click() }
async function until(predicate: () => boolean) {
  for (let i = 0; i < 200; i++) {
    if (predicate()) return
    await new Promise((resolve) => setTimeout(resolve, 5))
  }
  assert.fail("Expected DOM state did not arrive")
}

describe("static homepage interactions", () => {
  it("keeps the fresh notice visible and saves a rejection", (t) => {
    const env = setup(); t.after(() => env.dispose())
    const banner = env.document.querySelector<HTMLElement>("[data-gm-cookie-banner]")!
    assert.equal(banner.hidden, false)
    assert.deepEqual(env.changes, [false])
    click(env.document, '[data-consent-action="reject"]')
    assert.equal(getCookieConsent()?.analytics, false)
    assert.equal(getCookieConsent()?.profiling, false)
    assert.equal(banner.hidden, true)
    assert.deepEqual(env.changes, [false, false])
  })

  it("allows acceptance and later withdrawal through preferences", (t) => {
    const env = setup(); t.after(() => env.dispose())
    click(env.document, '[data-consent-action="accept"]')
    assert.equal(getCookieConsent()?.analytics, true)
    click(env.document, '[data-action="open-preferences"]')
    const toggle = env.document.querySelector<HTMLElement>("#toggle-analytics")!
    assert.equal(toggle.getAttribute("aria-checked"), "true")
    toggle.click()
    click(env.document, '[data-consent-action="save"]')
    assert.equal(getCookieConsent()?.analytics, false)
    assert.equal(getCookieConsent()?.profiling, false)
    assert.equal(env.document.querySelector('[role="dialog"][aria-label="Gestione preferenze cookie"]'), null)
    assert.deepEqual(env.changes, [false, true, false])
  })

  it("traps focus in preferences and restores it on Escape without inventing consent", (t) => {
    const env = setup(); t.after(() => env.dispose())
    const trigger = env.document.querySelector<HTMLElement>('[data-consent-action="preferences"]')!
    trigger.focus(); trigger.click()
    const first = env.document.querySelector<HTMLElement>("#toggle-analytics")!
    assert.equal(env.document.activeElement, first)
    const technical = env.document.querySelector<HTMLButtonElement>("#toggle-technical")!
    assert.equal(technical.disabled, true)
    env.document.dispatchEvent(new env.window.KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true, cancelable: true }))
    const last = env.document.querySelector('[role="dialog"] [data-consent-action="accept"]')
    assert.equal(env.document.activeElement, last)
    env.document.dispatchEvent(new env.window.KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))
    assert.equal(env.document.activeElement, trigger)
    assert.equal(getCookieConsent(), null)
    assert.equal(env.document.querySelector<HTMLElement>("[data-gm-cookie-banner]")!.hidden, false)
  })

  it("opens and closes the same mobile navigation and pauses products", (t) => {
    const env = setup(); t.after(() => env.dispose())
    const toggle = env.document.querySelector<HTMLElement>("[data-static-mobile-toggle]")!
    toggle.click()
    assert.equal(toggle.getAttribute("aria-expanded"), "true")
    assert.equal(env.document.querySelectorAll('[data-static-mobile-menu] a[href="/assessment"]').length, 1)
    env.document.dispatchEvent(new env.window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
    assert.equal(toggle.getAttribute("aria-expanded"), "false")
    assert.equal(env.document.querySelector("[data-static-mobile-menu]"), null)
    const pause = env.document.querySelector<HTMLElement>("[data-static-products-pause]")!
    pause.click()
    assert.equal(pause.getAttribute("aria-pressed"), "true")
    assert.equal(env.document.querySelector<HTMLElement>(".marquee-track")!.style.animationPlayState, "paused")
    pause.click()
    assert.equal(pause.getAttribute("aria-pressed"), "false")
  })

  it("blocks an empty newsletter and focuses the first invalid field", async (t) => {
    let calls = 0
    const env = setup(async () => { calls++; throw new Error("must not send") }); t.after(() => env.dispose())
    const form = env.document.querySelector<HTMLFormElement>("[data-newsletter-form]")!
    form.dispatchEvent(new env.window.SubmitEvent("submit", { bubbles: true, cancelable: true }))
    await until(() => form.querySelectorAll('[role="alert"]').length === 2)
    assert.equal(calls, 0)
    assert.equal(env.document.activeElement, form.querySelector('[name="email"]'))
    assert.equal(form.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, false)
    assert.ok(form.querySelector('button[type="submit"] svg'), "preserves the button icon after validation")
    assert.equal(form.querySelector('[data-newsletter-error="consensoNewsletter"]')!.parentElement, form, "keeps the consent error below the checkbox row on narrow screens")
  })

  it("shows provider errors as text and does not report success", async (t) => {
    const env = setup(async () => new Response(JSON.stringify({ success: false, error: "<img src=x onerror=alert(1)>" }), { status: 503 })); t.after(() => env.dispose())
    const form = env.document.querySelector<HTMLFormElement>("[data-newsletter-form]")!
    form.querySelector<HTMLInputElement>('[name="email"]')!.value = "test@example.com"
    form.querySelector<HTMLInputElement>('[name="consensoNewsletter"]')!.checked = true
    form.dispatchEvent(new env.window.SubmitEvent("submit", { bubbles: true, cancelable: true }))
    await until(() => Boolean(form.querySelector('[role="alert"]')))
    assert.equal(form.querySelector('[role="alert"]')!.textContent, "<img src=x onerror=alert(1)>")
    assert.equal(form.querySelector("img"), null)
    assert.equal(env.document.querySelector('[role="status"]'), null)
  })

  it("blocks concurrent submissions and confirms only an accepted response", async (t) => {
    let calls = 0
    let complete!: (response: Response) => void
    const env = setup(async (_url, init) => {
      calls++
      const payload = JSON.parse(String(init?.body))
      assert.equal(payload.consensoNewsletter, true)
      assert.equal(payload.source, "footer")
      return new Promise<Response>((resolve) => { complete = resolve })
    }); t.after(() => env.dispose())
    const form = env.document.querySelector<HTMLFormElement>("[data-newsletter-form]")!
    form.querySelector<HTMLInputElement>('[name="email"]')!.value = "test@example.com"
    form.querySelector<HTMLInputElement>('[name="consensoNewsletter"]')!.checked = true
    for (let i = 0; i < 2; i++) form.dispatchEvent(new env.window.SubmitEvent("submit", { bubbles: true, cancelable: true }))
    await until(() => calls === 1)
    assert.equal(form.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, true)
    complete(new Response(JSON.stringify({ success: true }), { status: 200 }))
    await until(() => Boolean(env.document.querySelector('[role="status"]')))
    assert.equal(calls, 1)
    assert.match(env.document.querySelector('[role="status"]')!.textContent!, /Iscrizione registrata/)
  })
})

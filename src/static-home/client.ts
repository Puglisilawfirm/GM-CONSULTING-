import {
  COOKIE_CONSENT_CHANGED_EVENT,
  getCookieConsent,
  setCookieConsent,
} from "../lib/cookie-consent"
import { validateNewsletterForm } from "../lib/newsletter-form"
import type { NewsletterSource } from "../lib/newsletter"
import { syncHomeAnalytics, trackHomeClick } from "./analytics"

type Dependencies = {
  fetcher?: typeof fetch
  consentChanged?: () => void
}

/** Enhance the server-produced homepage without hydrating its static content. */
export function mountStaticHome(doc: Document, dependencies: Dependencies = {}) {
  const view = doc.defaultView!
  const fetcher = dependencies.fetcher ?? fetch
  const consentChanged = dependencies.consentChanged ?? (() => { void syncHomeAnalytics().catch(() => {}) })
  const banner = doc.querySelector<HTMLElement>("[data-gm-cookie-banner]")
  let preferences: HTMLElement | null = null
  let menu: HTMLElement | null = null
  let lastFocus: HTMLElement | null = null
  const busyForms = new WeakSet<HTMLFormElement>()

  function cloneTemplate(id: string) {
    const template = doc.getElementById(id) as HTMLTemplateElement | null
    return template?.content.firstElementChild?.cloneNode(true) as HTMLElement | undefined
  }

  function focusable(root: HTMLElement) {
    return Array.from(root.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),[tabindex="0"]'))
  }

  function closePreferences() {
    preferences?.remove()
    preferences = null
    if (banner) banner.hidden = Boolean(getCookieConsent())
    lastFocus?.focus()
  }

  function toggleAnalytics(allowed: boolean) {
    const toggle = preferences?.querySelector<HTMLElement>("#toggle-analytics")
    if (!toggle) return
    toggle.setAttribute("aria-checked", String(allowed))
    toggle.classList.toggle("bg-brand", allowed)
    toggle.classList.toggle("bg-fog", !allowed)
    const knob = toggle.firstElementChild!
    knob.classList.toggle("translate-x-5", allowed)
    knob.classList.toggle("translate-x-1", !allowed)
  }

  function openPreferences() {
    if (preferences) return
    lastFocus = doc.activeElement as HTMLElement | null
    preferences = cloneTemplate("gm-cookie-preferences") ?? null
    if (!preferences) return
    toggleAnalytics(getCookieConsent()?.analytics === true)
    if (banner) banner.hidden = true
    doc.body.append(preferences)
    focusable(preferences)[0]?.focus()
  }

  function saveConsent(analytics: boolean) {
    setCookieConsent({ analytics, profiling: false })
    closePreferences()
    if (banner) banner.hidden = true
  }

  function setMenu(open: boolean) {
    const toggle = doc.querySelector<HTMLElement>("[data-static-mobile-toggle]")
    if (!toggle) return
    menu?.remove()
    menu = null
    toggle.setAttribute("aria-expanded", String(open))
    toggle.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu")
    const icon = cloneTemplate(open ? "gm-menu-close-icon" : "gm-menu-open-icon")
    if (icon) toggle.replaceChildren(icon)
    if (open) {
      menu = cloneTemplate("gm-mobile-menu") ?? null
      if (menu) {
        toggle.closest("header")?.append(menu)
        focusable(menu)[0]?.focus()
      }
    } else toggle.focus()
  }

  function handleClick(event: MouseEvent) {
    const target = event.target as Element | null
    if (!target?.closest) return
    const consentAction = target.closest<HTMLElement>("[data-consent-action]")?.dataset.consentAction
    if (consentAction) {
      if (consentAction === "preferences") openPreferences()
      if (consentAction === "accept") saveConsent(true)
      if (consentAction === "reject") saveConsent(false)
      if (consentAction === "save") saveConsent(preferences?.querySelector("#toggle-analytics")?.getAttribute("aria-checked") === "true")
      return
    }
    if (target.closest('[data-action="open-preferences"]')) { openPreferences(); return }
    if (target.closest("#toggle-analytics")) { toggleAnalytics(target.closest("#toggle-analytics")?.getAttribute("aria-checked") !== "true"); return }
    if (target === preferences) { closePreferences(); return }
    if (target.closest("[data-static-mobile-toggle]")) { setMenu(!menu); return }
    if (menu?.contains(target) && target.closest("a")) setMenu(false)
    const pause = target.closest<HTMLElement>("[data-static-products-pause]")
    if (pause) {
      const paused = pause.getAttribute("aria-pressed") !== "true"
      pause.setAttribute("aria-pressed", String(paused))
      pause.textContent = paused ? "Riprendi scorrimento" : "Pausa scorrimento"
      const track = doc.querySelector<HTMLElement>(".marquee-track")
      if (track) track.style.animationPlayState = paused ? "paused" : "running"
    }
    trackHomeClick(target.closest<HTMLElement>("[data-analytics-target]")?.dataset.analyticsTarget)
  }

  function handleKey(event: KeyboardEvent) {
    const active = preferences ?? menu
    if (!active) return
    if (event.key === "Escape") {
      event.preventDefault()
      if (preferences) closePreferences()
      else setMenu(false)
      return
    }
    if (event.key !== "Tab") return
    const nodes = focusable(active)
    if (!nodes.length) return
    if (event.shiftKey && doc.activeElement === nodes[0]) { event.preventDefault(); nodes.at(-1)?.focus() }
    else if (!event.shiftKey && doc.activeElement === nodes.at(-1)) { event.preventDefault(); nodes[0].focus() }
  }

  function clearErrors(form: HTMLFormElement) {
    form.querySelectorAll("[data-newsletter-error]").forEach((node) => node.remove())
    form.querySelectorAll('[aria-invalid="true"]').forEach((node) => {
      node.setAttribute("aria-invalid", "false")
      node.removeAttribute("aria-describedby")
    })
  }

  function showError(form: HTMLFormElement, message: string, name?: string) {
    const error = doc.createElement("p")
    error.dataset.newsletterError = name ?? "server"
    error.setAttribute("role", "alert")
    error.className = "text-danger text-caption mt-1"
    error.textContent = message
    const field = name ? form.elements.namedItem(name) as HTMLInputElement | null : null
    if (field) {
      error.id = `${field.id}-error`
      field.setAttribute("aria-invalid", "true")
      field.setAttribute("aria-describedby", error.id)
      if (field.type === "checkbox") field.parentElement?.after(error)
      else field.parentElement?.append(error)
    } else form.append(error)
  }

  function handleInput(event: Event) {
    const field = event.target as HTMLInputElement
    const form = field.form
    if (!form?.matches("[data-newsletter-form]") || (field.name === "consensoNewsletter" && !field.checked)) return
    form.querySelectorAll<HTMLElement>("[data-newsletter-error]").forEach((error) => {
      if (error.dataset.newsletterError === field.name) error.remove()
    })
    field.setAttribute("aria-invalid", "false")
    field.removeAttribute("aria-describedby")
  }

  async function handleSubmit(event: SubmitEvent) {
    const form = event.target as HTMLFormElement
    if (!form.matches?.("[data-newsletter-form]")) return
    event.preventDefault()
    if (busyForms.has(form)) return
    busyForms.add(form)
    clearErrors(form)
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!
    button.disabled = true
    const original = Array.from(button.childNodes).map((node) => node.cloneNode(true))
    button.textContent = "Invio in corso…"
    try {
      let parsed
      try {
        parsed = await validateNewsletterForm(new view.FormData(form), form.dataset.newsletterSource as NewsletterSource)
      } catch {
        showError(form, "Impossibile verificare il modulo. Riprova tra poco.")
        return
      }
      if (!parsed.success) {
        const seen = new Set<string>()
        for (const issue of parsed.error.issues) {
          const name = String(issue.path[0])
          if (!seen.has(name)) showError(form, issue.message, name)
          seen.add(name)
        }
        const first = form.querySelector<HTMLInputElement>('[aria-invalid="true"]:not([name="website"])')
        first?.focus()
        return
      }
      try {
        const response = await fetcher("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) })
        const result = await response.json()
        if (!response.ok || !result.success) {
          showError(form, result.error || "Si è verificato un errore. Riprova più tardi.")
          return
        }
        const status = doc.createElement("div")
        status.setAttribute("role", "status")
        status.className = "text-sm text-paper-100"
        const title = doc.createElement("p")
        title.className = "font-medium"
        title.textContent = "Iscrizione registrata. Grazie."
        const detail = doc.createElement("p")
        detail.className = "mt-1 text-paper-200"
        detail.textContent = "Riceverai la prossima edizione della rassegna a questo indirizzo."
        status.append(title, detail)
        form.parentElement?.replaceChildren(status)
      } catch {
        showError(form, "Errore di rete. Verifica la connessione e riprova.")
      }
    } finally {
      busyForms.delete(form)
      button.disabled = false
      button.replaceChildren(...original)
    }
  }

  if (banner) banner.hidden = Boolean(getCookieConsent())
  doc.addEventListener("click", handleClick)
  doc.addEventListener("keydown", handleKey)
  doc.addEventListener("submit", handleSubmit)
  doc.addEventListener("input", handleInput)
  view.addEventListener(COOKIE_CONSENT_CHANGED_EVENT, consentChanged)
  consentChanged()
  return () => {
    preferences?.remove()
    menu?.remove()
    doc.removeEventListener("click", handleClick)
    doc.removeEventListener("keydown", handleKey)
    doc.removeEventListener("submit", handleSubmit)
    doc.removeEventListener("input", handleInput)
    view.removeEventListener(COOKIE_CONSENT_CHANGED_EVENT, consentChanged)
  }
}

if (typeof document !== "undefined" && document.documentElement.hasAttribute("data-gm-static-home")) mountStaticHome(document)

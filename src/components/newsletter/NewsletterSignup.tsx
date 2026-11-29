"use client"

import React, { useRef, useState, type FormEvent } from "react"
import { Mail } from "lucide-react"
import type { NewsletterInput, NewsletterSource } from "@/lib/newsletter"
import { validateNewsletterForm } from "@/lib/newsletter-form"

interface NewsletterSignupProps {
  source: NewsletterSource
  variant?: "panel" | "footer"
}

export function NewsletterSignup({ source, variant = "panel" }: NewsletterSignupProps) {
  const [serverError, setServerError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)
  const [errors, setErrors] = useState<Record<string, { message: string } | undefined>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submitting = useRef(false)
  const isFooter = variant === "footer"

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    const form = event.currentTarget
    submitting.current = true
    setIsSubmitting(true)
    setErrors({})
    setServerError(null)
    try {
      let parsed
      try {
        parsed = await validateNewsletterForm(new FormData(form), source)
      } catch {
        setServerError("Impossibile verificare il modulo. Riprova tra poco.")
        return
      }
      if (!parsed.success) {
        const nextErrors: Record<string, { message: string }> = {}
        for (const issue of parsed.error.issues) {
          const field = String(issue.path[0])
          nextErrors[field] ??= { message: issue.message }
        }
        setErrors(nextErrors)
        const firstInvalid = form.elements.namedItem(Object.keys(nextErrors)[0])
        if (firstInvalid instanceof HTMLInputElement && firstInvalid.name !== "website") firstInvalid.focus()
        return
      }
      await sendSubscription(parsed.data)
    } finally {
      submitting.current = false
      setIsSubmitting(false)
    }
  }

  async function sendSubscription(data: NewsletterInput) {
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (res.ok && result.success) {
        setSubscribed(true)
      } else {
        setServerError(result.error || "Si è verificato un errore. Riprova più tardi.")
      }
    } catch {
      setServerError("Errore di rete. Verifica la connessione e riprova.")
    }
  }

  const fieldId = `newsletter-${source}`
  const labelClass = isFooter
    ? "block text-caption text-paper-200 font-medium mb-2"
    : "block text-caption text-graphite font-medium mb-2"
  const inputClass = isFooter
    ? "w-full rounded-md border border-navy-800 bg-navy-900 px-4 py-3 text-body text-paper-50 outline-none transition-colors focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40"
    : "w-full rounded-md border border-mist bg-white px-4 py-3 text-body text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand-light"
  const consentClass = isFooter ? "text-caption text-paper-200" : "text-caption text-steel"

  if (subscribed) {
    return (
      <div role="status" className={isFooter ? "text-sm text-paper-100" : "text-body text-ink"}>
        <p className="font-medium">Iscrizione registrata. Grazie.</p>
        <p className={isFooter ? "mt-1 text-paper-200" : "mt-1 text-steel"}>
          Riceverai la prossima edizione della rassegna a questo indirizzo.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h2
        className={
          isFooter
            ? "font-mono text-mono-label uppercase text-gold-400 mb-4"
            : "font-display text-h3 text-ink"
        }
      >
        Newsletter
      </h2>
      <p className={isFooter ? "text-sm text-paper-200" : "text-body mt-3 max-w-2xl text-steel"}>
        Finanziamenti pubblici, strategia, business intelligence, compliance e cybersecurity: la
        selezione della rassegna nella tua casella. Nessuna cessione dei dati a terzi,
        disiscrizione in ogni momento.
      </p>

      <form method="post" action="/api/newsletter" data-newsletter-form data-newsletter-source={source} onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${fieldId}-website`}>Website</label>
          <input type="text" name="website" id={`${fieldId}-website`} autoComplete="off" tabIndex={-1} />
        </div>

        <div>
          <label htmlFor={`${fieldId}-email`} className={labelClass}>
            Email <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            id={`${fieldId}-email`}
            autoComplete="email"
            aria-required="true"
            name="email"
            required
            maxLength={320}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldId}-email-error` : undefined}
            className={inputClass}
            onChange={() => setErrors((current) => ({ ...current, email: undefined }))}
          />
          {errors.email && (
            <p id={`${fieldId}-email-error`} role="alert" className="text-danger text-caption mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id={`${fieldId}-consenso`}
            aria-required="true"
            name="consensoNewsletter"
            required
            aria-invalid={Boolean(errors.consensoNewsletter)}
            aria-describedby={errors.consensoNewsletter ? `${fieldId}-consenso-error` : undefined}
            className="mt-1 h-4 w-4 shrink-0"
            onChange={(event) => {
              if (event.currentTarget.checked) setErrors((current) => ({ ...current, consensoNewsletter: undefined }))
            }}
          />
          <label htmlFor={`${fieldId}-consenso`} className={consentClass}>
            Acconsento a ricevere la newsletter di GM Consulting e ho letto l&apos;
            <a href="/note-legali#privacy" className="underline underline-offset-4">
              informativa privacy
            </a>
            . <span className="text-danger">*</span>
          </label>
        </div>
        {errors.consensoNewsletter && (
          <p id={`${fieldId}-consenso-error`} role="alert" className="text-danger text-caption">
            {errors.consensoNewsletter.message}
          </p>
        )}

        {serverError && (
          <p role="alert" className="text-danger text-caption">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={
            isFooter
              ? "inline-flex items-center gap-2 rounded-md bg-gold-400 px-5 py-3 text-sm font-medium text-navy-900 transition-colors hover:bg-gold-300 disabled:opacity-60"
              : "inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-medium text-paper-50 transition-colors hover:bg-navy-800 disabled:opacity-60"
          }
        >
          <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
          {isSubmitting ? "Invio in corso…" : "Iscrivimi"}
        </button>
      </form>
    </div>
  )
}

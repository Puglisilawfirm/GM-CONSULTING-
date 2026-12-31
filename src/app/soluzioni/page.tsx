import { withPageSocial } from "@/lib/page-social-metadata"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Hero } from "@/components/ui/Hero"
import { solutionLandings } from "@/lib/landings/solutions"
import { pragmaDisAutomotive } from "@/lib/pragma-product"

export const metadata: Metadata = withPageSocial({
  title: "Soluzioni e prodotti per l'impresa",
  description:
    "Compliance Suite, Pragma DIS Automotive e consulenza su investimenti, pianificazione strategica, business intelligence e cybersecurity NIS2.",
  alternates: { canonical: "https://www.gmconsulting.one/soluzioni" },
})

export default function SoluzioniPage() {
  return (
    <>
      <Hero
        variant="compact"
        eyebrow="Soluzioni"
        title="Soluzioni e prodotti per l'impresa"
        lead="Programmi di compliance, supporto alle decisioni per il settore automotive e quattro linee di consulenza su investimenti, pianificazione, dati e cybersecurity."
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="mb-10 rounded-lg border border-brand bg-brand-soft p-8 grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8">
              <p className="text-eyebrow uppercase tracking-[0.12em] text-brand mb-3">Programma gestito</p>
              <h2 className="text-h3 text-ink mb-3">Compliance Suite</h2>
              <p className="text-body text-steel">
                GDPR, NIS2, D.Lgs. 231/2001, adeguati assetti e antiriciclaggio su un&apos;unica architettura di registri, controlli e scadenze, gestita da GM Consulting in collaborazione con Puglisi Law Firm. Senza software da installare.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/compliance-suite"
                className="inline-flex items-center gap-2 text-body font-medium text-brand hover:underline"
              >
                Scopri Compliance Suite
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
          <article className="mb-10 rounded-lg border border-mist bg-white p-8">
            <p className="text-eyebrow uppercase tracking-[0.12em] text-brand mb-3">Decision Intelligence · Automotive</p>
            <h2 className="text-h3 text-ink mb-3">{pragmaDisAutomotive.name}</h2>
            <p className="text-body text-steel mb-6">{pragmaDisAutomotive.description}</p>
            <a href={pragmaDisAutomotive.href} className="inline-flex items-center gap-2 text-body text-brand underline underline-offset-2">
              Visita il sito Pragma DIS Automotive
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </article>
          <div className="grid gap-8 lg:grid-cols-2">
            {solutionLandings.map((landing) => (
              <article key={landing.slug} className="rounded-lg border border-mist bg-white p-8">
                <p className="text-eyebrow uppercase tracking-[0.12em] text-brand mb-3">{landing.eyebrow}</p>
                <h2 className="text-h3 text-ink mb-3">{landing.h1}</h2>
                <p className="text-body text-steel mb-6">{landing.cardSummary}</p>
                <Link
                  href={`/soluzioni/${landing.slug}`}
                  className="inline-flex items-center gap-2 text-body text-brand hover:underline"
                >
                  Apri la pagina
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

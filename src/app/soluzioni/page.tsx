import { withPageSocial } from "@/lib/page-social-metadata"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Hero } from "@/components/ui/Hero"
import { solutionLandings } from "@/lib/landings/solutions"
import { pragmaDisAutomotive } from "@/lib/pragma-product"

export const metadata: Metadata = withPageSocial({
  title: "Servizi per l'impresa e cybersecurity",
  description:
    "Presidio Cybersecurity per app e agenti IA, consulenza per l'impresa e progetti dedicati a singoli settori: servizi gestiti da GM Consulting, non software.",
  alternates: { canonical: "https://www.gmconsulting.one/soluzioni" },
})

const card = "rounded-lg border border-mist bg-white p-8"
const cardLink = "inline-flex items-center gap-2 text-body text-brand underline underline-offset-2"

export default function SoluzioniPage() {
  const [presidio, ...servizi] = solutionLandings

  return (
    <>
      <Hero
        variant="compact"
        eyebrow="Servizi"
        title="Servizi per l'impresa, non software"
        lead="Al centro c'è la cybersecurity, che rende stabile l'efficienza e possibile il futuro. Persone, metodo, strumenti e controllo restano a nostro carico: all'impresa arriva il risultato. Lo chiamiamo Service as a Software."
      />

      <section className="bg-navy-900 py-16 lg:py-24" aria-labelledby="presidio">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-400">Per ogni impresa &middot; Presidio Cybersecurity</p>
            <h2 id="presidio" className="mt-4 font-display font-bold text-display-md text-paper-50">{presidio.h1}.</h2>
            <p className="mt-6 max-w-2xl text-body-lg text-paper-200">{presidio.cardSummary}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href={`/soluzioni/${presidio.slug}`}
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-6 py-3 font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              Scopri il Presidio
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <h2 className="text-h2 text-ink mb-3">Servizi per l&apos;impresa</h2>
          <p className="text-body text-steel max-w-3xl mb-10">Linee di consulenza che si attivano da sole o insieme al Presidio Cybersecurity.</p>
          <div className="grid gap-8 lg:grid-cols-2">
            {servizi.map((landing) => (
              <article key={landing.slug} className={card}>
                <p className="text-eyebrow uppercase tracking-[0.12em] text-brand mb-3">{landing.eyebrow}</p>
                <h3 className="text-h3 text-ink mb-3">{landing.h1}</h3>
                <p className="text-body text-steel mb-6">{landing.cardSummary}</p>
                <Link href={`/soluzioni/${landing.slug}`} className={cardLink}>
                  Apri la pagina
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <h2 className="text-h2 text-ink mb-3">Progetti dedicati</h2>
          <p className="text-body text-steel max-w-3xl mb-10">
            Servizi costruiti attorno alle esigenze di singoli clienti e settori, gestiti da GM Consulting con lo stesso metodo.
          </p>
          <div className="grid gap-8 lg:grid-cols-3">
            <article className={card}>
              <p className="text-eyebrow uppercase tracking-[0.12em] text-brand mb-3">Decisioni &middot; Automotive</p>
              <h3 className="text-h3 text-ink mb-3">{pragmaDisAutomotive.name}</h3>
              <p className="text-body text-steel mb-6">{pragmaDisAutomotive.description}</p>
              <a href={pragmaDisAutomotive.href} className={cardLink}>
                Visita il sito
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </article>
            <article className={card}>
              <p className="text-eyebrow uppercase tracking-[0.12em] text-brand mb-3">Programma gestito</p>
              <h3 className="text-h3 text-ink mb-3">Compliance Suite</h3>
              <p className="text-body text-steel mb-6">
                GDPR, NIS2, D.Lgs. 231/2001, adeguati assetti e antiriciclaggio su un&apos;unica architettura di registri, controlli e scadenze, gestita da GM Consulting in collaborazione con Puglisi Law Firm. Senza software da installare.
              </p>
              <Link href="/compliance-suite" className={cardLink}>
                Scopri Compliance Suite
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
            <article className={card}>
              <p className="text-eyebrow uppercase tracking-[0.12em] text-brand mb-3">Antiriciclaggio &middot; Professionisti</p>
              <h3 className="text-h3 text-ink mb-3">Protocollo 23</h3>
              <p className="text-body text-steel mb-6">
                Gli adempimenti antiriciclaggio di notai, avvocati e commercialisti, organizzati in un percorso documentato.
              </p>
              <Link href="/protocollo-23" className={cardLink}>
                Scopri Protocollo 23
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

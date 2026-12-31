"use client"

import Link from "next/link"
import React, { useState } from "react"
import { pragmaDisAutomotive } from "@/lib/pragma-product"

interface Prodotto {
  slug: string
  nome: string
  claim: string | null
  subclaim: string | null
  tagline: string
  eyebrow: string | null
  statoLabel: string
  statoTone: "attivo" | "futuro"
  href: string
}

const PRODOTTI: Prodotto[] = [
  {
    slug: "presidio-cybersecurity",
    nome: "Presidio Cybersecurity",
    claim: "Il futuro è efficiente solo se è sicuro",
    subclaim: null,
    tagline: "App, assistenti e agenti IA governati dall'installazione in avanti",
    eyebrow: null,
    statoLabel: "Servizio",
    statoTone: "attivo",
    href: "/soluzioni/presidio-cybersecurity",
  },
  {
    slug: "pragma-dis-automotive",
    nome: pragmaDisAutomotive.name,
    claim: null,
    subclaim: null,
    tagline: pragmaDisAutomotive.tagline,
    eyebrow: null,
    statoLabel: "Disponibile",
    statoTone: "attivo",
    href: pragmaDisAutomotive.href,
  },
  {
    slug: "nis2-perimetro",
    nome: "Calcolatore NIS2",
    claim: null,
    subclaim: null,
    tagline: "Rientri nel perimetro? Soglie, gruppi e valutazione preliminare in tre minuti",
    eyebrow: null,
    statoLabel: "Gratuito",
    statoTone: "attivo",
    href: "/nis2/calcolatore",
  },
  {
    slug: "compliance-suite",
    nome: "Compliance Suite",
    claim: null,
    subclaim: null,
    tagline: "Programma di compliance multi-ambito per le PMI: GDPR, NIS2, 231, adeguati assetti, antiriciclaggio",
    eyebrow: null,
    statoLabel: "Disponibile",
    statoTone: "attivo",
    href: "/compliance-suite",
  },
  {
    slug: "protocollo-23",
    nome: "Protocollo 23",
    claim: null,
    subclaim: null,
    tagline: "Workflow automatizzato per adempimenti AML per notai, avvocati, commercialisti",
    eyebrow: null,
    statoLabel: "Disponibile",
    statoTone: "attivo",
    href: "/protocollo-23",
  },
  {
    slug: "healthcare-continuity",
    nome: "Healthcare Continuity Toolkit",
    claim: null,
    subclaim: null,
    tagline: "BIA, BCM ed Emergency Plan per strutture sanitarie",
    eyebrow: null,
    statoLabel: "Work in progress",
    statoTone: "futuro",
    href: "/aree-di-intervento#healthcare-emergency",
  },
]

const statoStyles = {
  attivo: "bg-gold-500/15 text-gold-300 border border-gold-500/30",
  futuro: "bg-paper-50/5 text-paper-50/60 border border-paper-50/10",
}

function ShieldIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 shrink-0">
      <path d="M20 4L6 10v10c0 9.94 5.97 19.21 14 22 8.03-2.79 14-12.06 14-22V10L20 4z" />
      <text x="12" y="26" fill="currentColor" stroke="none" fontSize="12" fontWeight="bold" fontFamily="monospace">23</text>
    </svg>
  )
}

function PresidioIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 shrink-0">
      <path d="M20 4L6 10v9c0 8.6 5.6 14.8 14 17 8.4-2.2 14-8.4 14-17v-9L20 4z" />
      <path d="M13 20l5 5 9-10" />
    </svg>
  )
}

function PulseIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 shrink-0">
      <polyline points="2,20 10,20 14,8 18,32 22,14 26,26 30,20 38,20" />
    </svg>
  )
}

function RadarIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 shrink-0">
      <circle cx="20" cy="20" r="16" />
      <circle cx="20" cy="20" r="9" />
      <circle cx="20" cy="20" r="2" fill="currentColor" stroke="none" />
      <path d="M20 20L31 9" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 shrink-0">
      <path d="M20 6L4 14l16 8 16-8-16-8z" />
      <path d="M4 20l16 8 16-8" />
      <path d="M4 26l16 8 16-8" />
    </svg>
  )
}

const glyphs: Record<string, () => React.JSX.Element> = {
  "presidio-cybersecurity": PresidioIcon,
  "pragma-dis-automotive": RadarIcon,
  "nis2-perimetro": RadarIcon,
  "compliance-suite": LayersIcon,
  "protocollo-23": ShieldIcon,
  "healthcare-continuity": PulseIcon,
}

function cardMinWidth(prodotto: Prodotto): string {
  if (prodotto.claim && prodotto.subclaim) return "md:min-w-[480px]"
  if (prodotto.claim) return "md:min-w-[420px]"
  return "md:min-w-[360px]"
}

function ProdottoCard({ item, duplicate = false }: { item: Prodotto; duplicate?: boolean }) {
  const Glyph = glyphs[item.slug]
  return (
    <Link
      href={item.href}
      prefetch={false}
      className={`flex w-[calc(100vw-2rem)] shrink-0 items-center gap-3 px-4 md:w-auto md:gap-5 md:px-8 group ${cardMinWidth(item)}`}
      tabIndex={duplicate ? -1 : undefined}
    >
      <span aria-hidden="true" className="hidden md:block"><Glyph /></span>
      <div className="flex flex-col justify-center min-w-0">
        {item.eyebrow && (
          <span className="font-mono text-mono-label uppercase text-gold-400">
            {item.eyebrow}
          </span>
        )}
        <span className="font-display font-medium text-[20px] text-paper-50 leading-tight">
          {item.nome}
        </span>
        {item.claim && (
          <p className="font-display italic text-[15px] text-gold-400 leading-snug mt-0.5">
            {item.claim}
          </p>
        )}
        {item.subclaim && (
          <p className="font-sans italic text-[12.5px] text-paper-200/80 leading-snug mt-0.5">
            {item.subclaim}
          </p>
        )}
        <span className="text-[13px] text-paper-200 leading-snug mt-1">
          {item.tagline}
        </span>
      </div>
      <span className={`shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full whitespace-nowrap md:ml-4 ${statoStyles[item.statoTone]}`}>
        {item.statoLabel}
      </span>
    </Link>
  )
}

export function BannerProdottiAnimato() {
  const [paused, setPaused] = useState(false)
  const cards = (duplicate = false) => PRODOTTI.map((item) => (
    <div key={item.slug} className="flex items-center">
      <ProdottoCard item={item} duplicate={duplicate} />
      <div className="w-px h-16 bg-gold-700/30 mx-4 shrink-0" aria-hidden="true" />
    </div>
  ))

  return (
    <section
      aria-label="Servizi e progetti di GM Consulting"
      tabIndex={0}
      className="product-banner relative min-h-32 py-3 md:min-h-0 md:h-28 md:py-0 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 border-y border-gold-700/40 overflow-x-auto md:overflow-hidden focus-within:overflow-x-auto group"
    >
      <button
        type="button"
        aria-pressed={paused}
        data-static-products-pause
        onClick={() => setPaused(!paused)}
        className="hidden md:block absolute right-2 top-1 z-10 rounded bg-navy-900 px-2 py-1 text-xs text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300"
      >
        {paused ? "Riprendi scorrimento" : "Pausa scorrimento"}
      </button>
      <div className="marquee-track animate-marquee group-hover:animate-marquee-slow h-full items-center" style={{ animationPlayState: paused ? "paused" : "running" }}>
        <div className="flex items-center h-full">{cards()}</div>
        <div className="hidden md:flex items-center h-full" aria-hidden="true">{cards(true)}</div>
      </div>
    </section>
  )
}

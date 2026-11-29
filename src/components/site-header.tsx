"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Menu, X } from "lucide-react"

const NAV_ITEMS = [
  { href: "/azienda", label: "Azienda" },
  { href: "/metodo", label: "Metodo" },
  { href: "/soluzioni", label: "Soluzioni" },
  { href: "/aree-di-intervento", label: "Aree di intervento" },
  { href: "/compliance", label: "Compliance" },
  { href: "/insights", label: "Insights" },
  { href: "/rassegna", label: "Cosa Accade" },
]

export function SiteHeader({ initialDrawerOpen = false }: { initialDrawerOpen?: boolean } = {}) {
  const [drawerOpen, setDrawerOpen] = useState(initialDrawerOpen)

  return (
    <header className="sticky top-0 z-50 bg-paper-50 md:bg-paper-50/95 md:backdrop-blur-md border-b border-border">
      <div className="max-w-[1600px] mx-auto h-[72px] md:h-[88px] px-6 md:px-10 lg:px-14 flex items-center gap-2 md:gap-6">
        {/* Logo lockup */}
        <Link href="/" className="flex min-w-0 items-center gap-2 md:gap-3 group xl:shrink-0">
          <Image
            src="/logo-gmconsulting-72.webp"
            alt=""
            width={72}
            height={72}
            priority
            className="h-14 w-14 shrink-0 md:h-[72px] md:w-[72px] transition-transform group-hover:scale-[1.02]"
          />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="font-display font-medium text-[18px] md:text-[22px] text-ink tracking-[-0.01em]">
              GM Consulting
            </span>
            <span className="font-sans font-medium text-[9.5px] md:text-[10.5px] uppercase tracking-[0.16em] text-gold-800 mt-1">
              <span className="2xl:hidden">S.r.l. · Strategic Planning</span>
              <span className="hidden 2xl:inline">S.r.l. · Strategic Planning &amp; Business Transformation</span>
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="ml-auto hidden xl:flex items-center gap-6" aria-label="Navigazione principale">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink hover:text-navy-700 underline-offset-8 decoration-2 decoration-gold-500 hover:underline transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA desktop */}
        <Link
          href="/assessment"
          className="hidden xl:inline-flex items-center bg-navy-900 hover:bg-navy-800 text-paper-50 font-medium text-sm px-5 py-2.5 rounded-md transition-colors"
        >
          Richiedi assessment
          <ArrowRight className="ml-2 h-3.5 w-3.5 text-gold-400" />
        </Link>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="xl:hidden ml-auto shrink-0 p-2 text-ink hover:text-navy-700 transition-colors"
          onClick={() => setDrawerOpen(!drawerOpen)}
          data-static-mobile-toggle
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? "Chiudi menu" : "Apri menu"}
        >
          {drawerOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div
          data-static-mobile-menu
          className="xl:hidden absolute left-0 right-0 top-full z-40 max-h-[calc(100vh-72px)] overflow-y-auto bg-paper-50 border-b border-border shadow-lg"
          role="dialog"
          aria-modal="true"
          aria-label="Menu di navigazione"
        >
          <nav className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-1" aria-label="Navigazione mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-display text-[22px] text-ink py-4 border-b border-border hover:text-navy-700 transition-colors"
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/assessment"
              className="mt-6 flex items-center justify-center bg-navy-900 hover:bg-navy-800 text-paper-50 font-medium text-base px-6 py-3.5 rounded-md transition-colors"
              onClick={() => setDrawerOpen(false)}
            >
              Richiedi assessment
              <ArrowRight className="ml-2 h-4 w-4 text-gold-400" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

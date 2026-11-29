import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BannerProdottiAnimato } from "@/components/banner-prodotti-animato"
import { GoogleAnalytics } from "@/components/GoogleAnalytics"
import { CookieBanner } from "@/components/CookieBanner"
import { SiteAnalytics } from "@/components/SiteAnalytics"
import { VercelWebAnalytics } from "@/components/VercelWebAnalytics"
import { getCookieConsentBootstrapScript } from "@/lib/cookie-consent"

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-latin.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-italic-latin.woff2", weight: "400 900", style: "italic" },
  ],
  fallback: ["GM Playfair Fallback", "Times New Roman", "serif"],
  adjustFontFallback: false,
  variable: "--font-playfair",
  display: "swap",
})

const inter = localFont({
  src: [{ path: "./fonts/inter-latin.woff2", weight: "300 700", style: "normal" }],
  fallback: ["GM Inter Fallback", "Arial", "sans-serif"],
  adjustFontFallback: false,
  variable: "--font-inter",
  display: "swap",
})

const jetbrains = localFont({
  src: [{ path: "./fonts/jetbrains-mono-latin.woff2", weight: "400 500", style: "normal" }],
  fallback: ["GM Mono Fallback", "monospace"],
  adjustFontFallback: false,
  variable: "--font-jetbrains",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gmconsulting.one"),
  title: {
    default: "GM Consulting S.r.l. — Consulenza direzionale e compliance",
    // Il suffisso pesa su ogni titolo: con la ragione sociale completa le
    // pagine superavano i 65 caratteri utili nello snippet.
    template: "%s — GM Consulting",
  },
  description:
    "GM Consulting S.r.l. — Consulenza direzionale per imprese italiane: compliance normativa, automazione dei processi, governance e risk management. Sede a Catania.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    url: "https://www.gmconsulting.one/",
    locale: "it_IT",
    siteName: "GM Consulting S.r.l.",
    title: "GM Consulting S.r.l. — Consulenza direzionale, compliance, automazione",
    description:
      "Consulenza direzionale per imprese italiane: compliance normativa, automazione dei processi, governance e risk management.",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GM Consulting S.r.l. — Consulenza direzionale, compliance, automazione",
    description:
      "Consulenza direzionale per imprese italiane: compliance normativa, automazione dei processi, governance e risk management.",
    images: ["/og-default.png"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "GM Consulting S.r.l.",
  legalName: "GM Consulting S.r.l.",
  alternateName: "GM Consulting",
  description:
    "Società di consulenza italiana specializzata in compliance strategica, governance, finanza-controllo, legal tech, automazione di processo e healthcare/emergency management.",
  url: "https://www.gmconsulting.one",
  email: "info@gmconsulting.one",
  logo: "https://www.gmconsulting.one/logo-gmconsulting-512.png",
  image: "https://www.gmconsulting.one/logo-gmconsulting-512.png",
  foundingDate: "2002-10-30",
  vatID: "IT04006730875",
  taxID: "04006730875",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Nuovalucello 81/C",
    addressLocality: "Catania",
    addressRegion: "CT",
    postalCode: "95126",
    addressCountry: "IT",
  },
  areaServed: "IT",
  knowsAbout: [
    "Compliance Strategica",
    "Modello 231",
    "GDPR",
    "NIS2",
    "ISO 27001",
    "ISO 37001",
    "UNI 11871:2022",
    "Governance",
    "Business Continuity",
    "Healthcare Emergency Management",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className={`${playfair.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script data-gm-consent-bootstrap dangerouslySetInnerHTML={{ __html: getCookieConsentBootstrapScript() }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-gold-500 focus:text-navy-950 focus:px-4 focus:py-2 focus:rounded-md focus:font-medium"
        >
          Vai al contenuto principale
        </a>
        <SiteHeader />
        <BannerProdottiAnimato />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <SiteAnalytics />
        <GoogleAnalytics />
        <VercelWebAnalytics />
        <CookieBanner />
      </body>
    </html>
  )
}

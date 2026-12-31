import { complianceCatalog as standards, complianceReferenceCount } from "@/lib/compliance-catalog"
import type { Metadata } from "next"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: { absolute: "GM Consulting S.r.l. — Cybersecurity, efficienza e futuro" },
  description: "Cybersecurity di app, assistenti e agenti IA, compliance, governance e automazione: servizi per l'impresa gestiti da GM Consulting, a Catania dal 2002.",
  alternates: { canonical: "https://www.gmconsulting.one/" },
  openGraph: {
    title: "GM Consulting — Il futuro è efficiente solo se è sicuro.",
    description: "Cybersecurity di app, assistenti e agenti IA, sei aree di intervento integrate, dieci standard di compliance presidiati. Servizi professionali per imprese e organizzazioni complesse, in convenzione con Studio Legale Avv. Maria Puglisi.",
    type: "website",
    locale: "it_IT",
    siteName: "GM Consulting",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "GM Consulting — From strategy to results" }],
  },
}

const areas = [
  {
    number: "01",
    total: "06",
    title: "Compliance Strategica & Business Planning",
    description: "Modelli di organizzazione, gestione e controllo ex D.Lgs. 231/2001 integrati con la pianificazione strategica e il business planning quinquennale.",
    href: "/aree-di-intervento#compliance-strategica",
  },
  {
    number: "02",
    total: "06",
    title: "Automazione & Ottimizzazione Processi",
    description: "Mappatura, reingegnerizzazione e automazione di processi amministrativi e operativi, con metriche di efficienza misurabili e indicatori di performance verificabili.",
    href: "/aree-di-intervento#automazione-processi",
  },
  {
    number: "03",
    total: "06",
    title: "Finanza Controllo & Modellazione Predittiva",
    description: "Sistemi di controllo di gestione, modelli previsionali, stress test e scenario analysis per la sostenibilità economico-finanziaria.",
    href: "/aree-di-intervento#finanza-controllo",
  },
  {
    number: "04",
    total: "06",
    title: "Governance & Architettura Organizzativa",
    description: "Disegno e revisione di assetti organizzativi adeguati ex art. 2086 c.c., funzioni di controllo interno, deleghe e procure.",
    href: "/aree-di-intervento#governance-organizzativa",
  },
  {
    number: "05",
    total: "06",
    title: "Legal Tech & Trasformazione Digitale",
    description: "Soluzioni applicative per la gestione del rischio legale, protocolli digitali, workflow di compliance integrati con i sistemi gestionali aziendali.",
    href: "/aree-di-intervento#trasformazione-digitale",
  },
  {
    number: "06",
    total: "06",
    title: "Healthcare & Emergency Management",
    description: "Business Impact Analysis, Business Continuity Management e piani di emergenza per strutture sanitarie e organizzazioni complesse a continuità critica.",
    href: "/aree-di-intervento#healthcare-emergency",
  },
]

const phases = [
  {
    numeral: "I",
    title: "Discovery & Assessment",
    description: "Rilevazione documentale, interviste strutturate, gap analysis rispetto agli standard di riferimento.",
  },
  {
    numeral: "II",
    title: "Design & Engineering",
    description: "Progettazione del modello, drafting dei protocolli, taratura degli indicatori di presidio.",
  },
  {
    numeral: "III",
    title: "Implementation & Training",
    description: "Rilascio operativo, formazione del personale, integrazione con i sistemi gestionali esistenti.",
  },
  {
    numeral: "IV",
    title: "Continuous Assurance",
    description: "Monitoraggio periodico, audit interni, revisione del modello in risposta a eventi normativi e di processo.",
  },
]

const stats = [
  {
    value: "2002",
    label: "ANNO DI COSTITUZIONE",
    caption: "Oltre vent’anni di operatività continuativa sul mercato della consulenza professionale.",
  },
  {
    value: "6",
    label: "AREE DI INTERVENTO",
    caption: "Capabilities integrate dalla compliance strategica all’emergency management.",
  },
  {
    value: String(complianceReferenceCount),
    label: "STANDARD PRESIDIATI",
    caption: "Da GDPR e NIS2 a ISO 27001, sino al D.Lgs. 231/2001 e a ISO 22301.",
  },
  {
    value: "4",
    label: "PROGETTI DEDICATI",
    caption: "Pragma DIS Automotive, Compliance Suite e Protocollo 23 disponibili; Healthcare Continuity Toolkit work in progress.",
  },
]

const pilastri = [
  {
    title: "Cybersecurity",
    text: "Censiamo app, assistenti e agenti, ne limitiamo i permessi e ne controlliamo le azioni, dal momento dell’installazione.",
  },
  {
    title: "Efficienza",
    text: "La stessa mappa che rivela i permessi superflui mostra programmi duplicati, abbonamenti inutilizzati e passaggi da automatizzare.",
  },
  {
    title: "Futuro",
    text: "Chi governa i propri strumenti può adottare l’intelligenza artificiale sapendo che cosa le affida e come riprenderlo.",
  },
]

const articles = [
  {
    title: "Cybersecurity: il fuoco amico dei nostri assistenti e delle nostre app",
    date: "31 DICEMBRE 2026",
    category: "CYBERSECURITY",
    href: "/insights/cybersecurity-fuoco-amico-assistenti-app",
    excerpt: "Perché antivirus e firewall non bastano più, e quale figura specialistica serve all’impresa dal momento dell’installazione.",
  },
  {
    title: "Rapporto Clusit 2026: analisi dei dati e architettura di presidio per le PMI",
    date: "4 NOVEMBRE 2026",
    category: "CYBERSECURITY & NIS2",
    href: "/insights/rapporto-clusit-2026-pmi-presidio-cybersecurity",
    excerpt: "Le due edizioni del Rapporto lette dalla fonte e la valutazione indipendente di GM Consulting: un'architettura di presidio a sei strati, con un indicatore di esito per ciascuno.",
  },
  {
    title: "L'integrazione fra ISO 37001:2025, ISO 37301 e D.Lgs. 231/2001",
    date: "20 MAGGIO 2026",
    category: "COMPLIANCE INTEGRATA",
    href: "/insights/iso-37001-37301-dlgs-231-architettura-integrata",
    excerpt: "Architettura unica per tre sistemi sovrapposti: compliance anticorruzione, conformità normativa e responsabilità amministrativa degli enti.",
  },
]

export default function HomePage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": "https://www.gmconsulting.one/#organization",
            name: "GM Consulting S.r.l.",
            alternateName: "GM Consulting",
            url: "https://www.gmconsulting.one/",
            logo: "https://www.gmconsulting.one/logo-gmconsulting-512.png",
            image: "https://www.gmconsulting.one/logo-gmconsulting-512.png",
            description: "Società di consulenza italiana specializzata in cybersecurity, compliance strategica, governance, finanza-controllo, legal tech, automazione di processo e healthcare/emergency management.",
            foundingDate: "2002-10-30",
            vatID: "IT04006730875",
            taxID: "04006730875",
            address: { "@type": "PostalAddress", streetAddress: "Via Nuovalucello 81/C", addressLocality: "Catania", addressRegion: "CT", postalCode: "95126", addressCountry: "IT" },
            email: "info@gmconsulting.one",
            areaServed: "IT",
            knowsAbout: ["Cybersecurity", "Governo degli agenti di intelligenza artificiale", "Compliance Strategica", "Modello 231", "GDPR", "NIS2", "ISO 27001", "ISO 37001", "UNI 11871:2022", "Governance", "Business Continuity", "Healthcare Emergency Management"],
          }),
        }}
      />

      {/* 6.1 — HERO */}
      <section
        className="relative bg-navy-900 min-h-[88vh] flex flex-col justify-end pt-32 pb-24 overflow-hidden"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent 0, transparent 2px, rgba(15,30,54,0.6) 2px, rgba(15,30,54,0.6) 3px)",
        }}
      >
        {/* Decorative year */}
        <span
          className="absolute bottom-0 right-0 font-display font-black text-[clamp(220px,30vw,380px)] text-gold-500/[0.05] leading-none select-none pointer-events-none"
          aria-hidden="true"
        >
          2002
        </span>

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 lg:px-14 w-full">
          <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-400">
            GM Consulting S.r.l. &middot; Catania &middot; dal 2002
          </p>

          <h1 className="mt-6 font-display font-bold text-display-xl max-[374px]:text-[32px] break-words text-paper-50">
            <span className="block">Il futuro è efficiente</span>
            <span className="block italic text-gold-400">solo se è sicuro.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-body-lg text-paper-200">
            App, assistenti e agenti di intelligenza artificiale lavorano già dentro le imprese. Li installiamo, li configuriamo e li teniamo sotto controllo, perché la cybersecurity diventi efficienza e l&apos;efficienza apra al futuro. Servizi, non software.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/soluzioni/presidio-cybersecurity"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Scopri il Presidio Cybersecurity
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/assessment"
              className="inline-flex items-center gap-2 border border-paper-200 text-paper-100 hover:bg-paper-50/10 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Richiedi un primo contatto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/soluzioni"
              className="inline-flex items-center gap-2 border border-gold-500/60 text-gold-300 hover:bg-gold-500/10 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Tutti i servizi
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Badge vertical */}
        <span
          className="hidden lg:block absolute right-10 bottom-32 font-mono text-mono-label uppercase tracking-[0.18em] text-gold-400/60"
          style={{ writingMode: "vertical-rl" }}
          aria-hidden="true"
        >
          Costituita nel 2002 — oltre vent’anni di attività
        </span>
      </section>

      {/* 6.1-ter — Cybersecurity, efficienza, futuro */}
      <section className="bg-navy-950 py-20 md:py-28 text-paper-100" aria-labelledby="presidio-home">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
          <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-400">
            PRESIDIO CYBERSECURITY &middot; PER OGNI IMPRESA
          </p>
          <h2 id="presidio-home" className="mt-4 max-w-3xl font-display font-bold text-display-md text-paper-50">
            Un servizio che resta sotto il nostro controllo.
          </h2>
          <p className="mt-6 max-w-3xl text-body-lg text-paper-200">
            L&apos;impresa non riceve un programma da imparare, ma un risultato: sapere quali strumenti operano al suo interno, con quali permessi e con quali limiti. Lo chiamiamo Service as a Software.
          </p>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {pilastri.map((pilastro) => (
              <div key={pilastro.title} className="border-t-2 border-gold-500 pt-6">
                <h3 className="font-display font-semibold text-h3 text-gold-300">{pilastro.title}</h3>
                <p className="mt-3 text-body text-paper-200">{pilastro.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <a
              href="/soluzioni/presidio-cybersecurity"
              className="inline-flex items-center gap-2 text-gold-400 font-semibold hover:text-gold-300 transition-colors"
            >
              Come funziona il Presidio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6.1-bis — In evidenza: Fuoco amico */}
      <section className="bg-paper-100 border-y border-gold-500/30" aria-labelledby="insight-evidenza">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-800">
              IN EVIDENZA &middot; CYBERSECURITY
            </p>
            <h2 id="insight-evidenza" className="mt-4 font-display font-bold text-display-md text-navy-950">
              Il fuoco amico dei nostri assistenti e delle nostre app
            </h2>
            <p className="mt-4 max-w-2xl text-body-lg text-ink-scale-700">
              Abbiamo difeso l&apos;impresa da chi voleva entrare; oggi una parte del rischio lavora già con noi, con le nostre credenziali e in nostro nome. Perché antivirus e firewall non bastano più, che cosa insegnano due casi del 2026 e quale figura specialistica serve, a partire dal momento dell&apos;installazione.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
            <a
              href="/insights/cybersecurity-fuoco-amico-assistenti-app"
              className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-paper-50 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Leggi l&apos;articolo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/assessment"
              className="inline-flex items-center justify-center gap-2 border border-navy-900 text-navy-900 hover:bg-navy-900/5 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Richiedi un colloquio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6.2 — Banner istituzionale */}
      <section className="bg-navy-950" aria-labelledby="banner-istituzionale">
        <h2 id="banner-istituzionale" className="sr-only">
          Dalla strategia ai risultati: strategia, dati, intelligenza, decisione, esecuzione
        </h2>
        <Image
          src="/images/banner-gm-consulting.webp"
          alt="GM Consulting — Anything is possible. Strategic planning & business transformation: dalla strategia ai dati, all'intelligenza, alla decisione, all'esecuzione."
          width={1983}
          height={793}
          sizes="100vw"
          className="hidden md:block w-full h-auto"
        />
        <Image
          src="/logo-gmconsulting-lockup-1024.png"
          alt="GM Consulting — strategic planning, business transformation, results."
          width={1024}
          height={1024}
          sizes="100vw"
          className="md:hidden w-full h-auto"
        />
      </section>

      {/* 6.3 — Sei aree */}
      <section className="deferred-home-section bg-paper-50 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
          <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-800">
            CAPABILITIES
          </p>
          <h2 className="mt-4 font-display font-bold text-display-md text-navy-950">
            Sei aree integrate, un solo metodo.
          </h2>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-scale-700">
            Ogni area opera autonomamente e in continuità con le altre. Le consegne sono modulari, gli incarichi si compongono per progetto, le metriche di assurance restano condivise.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area) => (
              <a
                key={area.number}
                href={area.href}
                className="group border border-border rounded-md p-8 bg-surface hover:shadow-lg hover:-translate-y-1 hover:border-gold-500 transition-all"
              >
                <span className="font-mono text-mono-label text-gold-800">
                  {area.number} / {area.total}
                </span>
                <h3 className="mt-4 font-display font-semibold text-h3 text-navy-950">
                  {area.title}
                </h3>
                <p className="mt-3 text-body text-ink-scale-700">
                  {area.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-gold-800 group-hover:text-gold-800 transition-colors">
                  Approfondisci
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6.4 — Metodo */}
      <section className="deferred-home-section bg-navy-900 text-paper-100 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
          <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-400">
            METODO
          </p>
          <h2 className="mt-4 font-display font-bold text-display-md text-paper-50">
            Quattro fasi. Una sola logica di assurance.
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {phases.map((phase) => (
              <div
                key={phase.numeral}
                className="p-8 border-l-2 border-gold-500/30 hover:border-gold-500 transition-colors"
              >
                <span className="block font-display font-black text-[120px] leading-[0.9] text-gold-500" aria-hidden="true">
                  {phase.numeral}
                </span>
                <h3 className="mt-6 font-display font-semibold text-h3 text-paper-50">
                  {phase.title}
                </h3>
                <p className="mt-3 text-body text-paper-200">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <a
              href="/metodo"
              className="inline-flex items-center gap-2 text-gold-400 font-semibold hover:text-gold-300 transition-colors"
            >
              Vedi il metodo in dettaglio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6.5 — Identità in numeri */}
      <section className="deferred-home-section bg-paper-100 py-20 md:py-24 border-y border-gold-500/30">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
          <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-800">
            GM CONSULTING IN NUMERI
          </p>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="block font-display font-bold text-[clamp(56px,5vw,72px)] text-navy-950 leading-none">
                  {stat.value}
                </span>
                <span className="mt-3 block font-mono text-mono-label uppercase text-gold-800">
                  {stat.label}
                </span>
                <p className="mt-2 text-sm text-ink-scale-700">
                  {stat.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.6 — Standard */}
      <section className="deferred-home-section bg-paper-50 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
          <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-800">
            COMPLIANCE FRAMEWORK
          </p>
          <h2 className="mt-4 font-display font-bold text-display-md text-navy-950">
            Dieci standard. Un solo presidio integrato.
          </h2>

          <div className="mt-14 grid grid-cols-2 lg:grid-cols-5 gap-4">
            {standards.map((std) => (
              <a
                key={std.sigla}
                href={std.href}
                className="block p-6 bg-surface border border-border rounded-md hover:border-gold-500 transition-colors"
              >
                <span className="block font-mono text-[18px] text-navy-950 font-semibold">
                  {std.sigla}
                </span>
                <p className="mt-2 text-[13px] text-ink-scale-700">
                  {std.description}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/compliance"
              className="inline-flex items-center gap-2 border border-navy-900 text-navy-900 hover:bg-navy-900/5 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              I sistemi di gestione integrati
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/compliance-suite"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-paper-50 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Il programma gestito: Compliance Suite
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-10 text-sm text-ink-scale-500 max-w-3xl">
            Le sigle elencate identificano gli standard di riferimento utilizzati nelle metodologie di lavoro. Eventuali certificazioni sono rilasciate da organismi terzi accreditati.
          </p>
        </div>
      </section>

      {/* 6.7 — Insights */}
      <section className="deferred-home-section bg-paper-50 py-24 md:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-800">
                INSIGHTS
              </p>
              <h2 className="mt-4 font-display font-bold text-display-md text-navy-950">
                Analisi e approfondimenti.
              </h2>
            </div>
            <a
              href="/insights"
              className="inline-flex items-center gap-2 text-gold-800 font-semibold hover:text-gold-800 transition-colors shrink-0"
            >
              Tutti gli articoli
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.href} className="group">
                {/* Dark cover */}
                <div className="relative h-[200px] bg-navy-900 rounded-t-md overflow-hidden flex items-end p-6">
                  <span
                    className="absolute top-4 right-4 font-display font-black text-[80px] leading-none text-gold-300 select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    GM
                  </span>
                </div>
                {/* Body */}
                <div className="p-6 bg-surface border border-border border-t-0 rounded-b-md">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-mono-label text-ink-scale-500">
                      {article.date}
                    </span>
                    <span className="font-mono text-mono-label text-gold-800">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display font-semibold text-h3 text-navy-950">
                    <a href={article.href} className="hover:text-gold-800 transition-colors">
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-sm text-ink-scale-700">
                    {article.excerpt}
                  </p>
                  <a
                    href={article.href}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-800 hover:text-gold-800 transition-colors"
                  >
                    Leggi
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6.8 — CTA finale */}
      <section className="deferred-home-section bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-10 lg:px-14 text-center">
          <p className="font-mono text-mono-label uppercase tracking-[0.22em] text-gold-400">
            PRIMO CONTATTO
          </p>
          <h2 className="mt-6 font-display font-bold text-display-lg text-paper-50">
            Iniziamo con un <span className="italic text-gold-400">assessment</span>. Senza impegno, senza retorica.
          </h2>
          <p className="mt-8 text-body-lg text-paper-200">
            Trenta minuti in videoconferenza per inquadrare il perimetro di rischio della Sua organizzazione e indicarLe se e dove può esserLe utile il nostro intervento.
          </p>
          <div className="mt-10">
            <a
              href="/assessment"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold px-8 py-4 rounded-md transition-colors text-lg"
            >
              Richiedi l&apos;assessment
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

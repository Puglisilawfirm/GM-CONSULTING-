export function GoogleAnalyticsNotice() {
  return <div className="space-y-3">
    <h3 className="text-h4 text-ink">Google Analytics 4 — aggiornamento del 29 novembre 2026</h3>
    <p>Solo con consenso alla categoria analitica, Google Analytics 4 misura visite alle pagine pubbliche,
      invii riusciti dei moduli commerciali e provenienza delle campagne tramite UTM. Il servizio è fornito
      da Google Ireland Limited / Google LLC e utilizza identificativi pseudonimi e cookie _ga e _ga_*,
      configurati per 60 giorni senza rinnovo automatico. I dati di utenti ed eventi sono conservati per 2 mesi.</p>
    <p>Non inviamo a Google nomi, email, telefono, organizzazione o contenuti dei moduli.
      Gli URL contengono soltanto percorsi pubblici censiti e, se presenti, utm_source, utm_medium e utm_campaign;
      i referrer sono ridotti all’origine. Google Signals e personalizzazione pubblicitaria sono disattivati.
      I trattamenti di Google possono comportare trasferimenti fuori dallo SEE, secondo le garanzie
      descritte nelle sue informative.</p>
    <p>Il consenso è facoltativo e revocabile tramite Cookie preferences nel footer.
      Senza consenso il tag Google non viene caricato; dopo la revoca il tracciamento è disabilitato e i cookie GA
      accessibili al sito sono rimossi. <a className="underline" href="https://policies.google.com/privacy?hl=it">Informativa Google</a>
      {" · "}<a className="underline" href="https://policies.google.com/technologies/partner-sites?hl=it">Uso dei dati sui siti partner</a>.</p>
  </div>
}

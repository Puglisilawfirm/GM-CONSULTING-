export const complianceCatalog = [
  { sigla: "GDPR", description: "Reg. UE 2016/679 — Protezione dei dati personali", href: "/compliance#gdpr" },
  { sigla: "NIS2", description: "Dir. UE 2022/2555 — Sicurezza reti e sistemi informativi", href: "/compliance#nis2" },
  { sigla: "D.Lgs. 231/2001", description: "Modelli di organizzazione gestione e controllo", href: "/compliance#dlgs-231" },
  { sigla: "ISO 27001", description: "Sicurezza delle informazioni", href: "/compliance#iso-27001" },
  { sigla: "ISO 37001", description: "Sistema di gestione anti-corruzione", href: "/compliance#iso-37001" },
  { sigla: "ISO 37301", description: "Compliance management system", href: "/compliance#iso-37301" },
  { sigla: "ISO 31000", description: "Risk management", href: "/compliance#iso-31000" },
  { sigla: "ISO 45001", description: "Salute e sicurezza sul lavoro", href: "/compliance#iso-45001" },
  { sigla: "ISO 22301", description: "Business continuity management", href: "/compliance#iso-22301" },
  { sigla: "UNI/PdR 125:2022", description: "Parità di genere", href: "/compliance#uni-pdr-125" },
] as const

export const complianceReferenceCount = complianceCatalog.length

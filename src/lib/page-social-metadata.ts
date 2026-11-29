import type { Metadata } from "next"

/** Share the page identity instead of inheriting the homepage's social title. */
export function withPageSocial(metadata: Metadata): Metadata {
  const title = typeof metadata.title === "string" ? metadata.title : undefined
  const canonical = metadata.alternates?.canonical
  const url = typeof canonical === "string" ? canonical : undefined
  const images = [{ url: "https://www.gmconsulting.one/og-default.png", width: 1200, height: 630 }]
  return {
    ...metadata,
    openGraph: {
      type: "website",
      locale: "it_IT",
      siteName: "GM Consulting S.r.l.",
      title,
      description: metadata.description ?? undefined,
      url,
      images,
      ...metadata.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: metadata.description ?? undefined,
      images,
      ...metadata.twitter,
    },
  }
}

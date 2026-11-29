import type { NewsletterSource } from "./newsletter"

/** Validate native form fields with the same schema used by the API. */
export async function validateNewsletterForm(fields: Pick<FormData, "get">, source: NewsletterSource) {
  const { newsletterSchema } = await import("./newsletter")
  return newsletterSchema.safeParse({
    email: fields.get("email") ?? "",
    source,
    consensoNewsletter: fields.get("consensoNewsletter") === "on",
    website: fields.get("website") ?? "",
  })
}

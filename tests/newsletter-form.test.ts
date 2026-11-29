import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { validateNewsletterForm } from "../src/lib/newsletter-form"

describe("native newsletter form boundary", () => {
  it("rejects an empty form with both email and consent errors", async () => {
    const result = await validateNewsletterForm(new FormData(), "footer")
    assert.equal(result.success, false)
    if (!result.success) assert.deepEqual(result.error.issues.map((x) => x.path[0]), ["email", "consensoNewsletter"])
  })

  it("does not treat a missing or false-valued checkbox as consent", async () => {
    for (const value of [undefined, "false"]) {
      const fields = new FormData()
      fields.set("email", "test@example.com")
      if (value !== undefined) fields.set("consensoNewsletter", value)
      assert.equal((await validateNewsletterForm(fields, "footer")).success, false)
    }
  })

  it("accepts a checked form and uses its configured source", async () => {
    const fields = new FormData()
    fields.set("email", "test@example.com")
    fields.set("consensoNewsletter", "on")
    fields.set("source", "forged")
    const result = await validateNewsletterForm(fields, "footer")
    assert.equal(result.success, true)
    if (result.success) assert.deepEqual(result.data, { email: "test@example.com", consensoNewsletter: true, source: "footer", website: "" })
  })

  it("blocks a filled honeypot before any submission", async () => {
    const fields = new FormData()
    fields.set("email", "test@example.com")
    fields.set("consensoNewsletter", "on")
    fields.set("website", "https://spam.example")
    assert.equal((await validateNewsletterForm(fields, "footer")).success, false)
  })
})

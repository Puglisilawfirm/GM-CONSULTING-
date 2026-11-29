import assert from "node:assert/strict"
import { it } from "node:test"
import { withPageSocial } from "../src/lib/page-social-metadata"

it("gives a shared internal URL the page title, description and canonical identity", () => {
  const meta = withPageSocial({ title: "Metodo", description: "Le quattro fasi del metodo.", alternates: { canonical: "https://www.gmconsulting.one/metodo" } })
  assert.equal(meta.openGraph?.title, "Metodo")
  assert.equal(meta.openGraph?.url, "https://www.gmconsulting.one/metodo")
  assert.equal(meta.twitter?.description, "Le quattro fasi del metodo.")
  assert.ok(meta.openGraph?.images)
})

it("preserves specific social imagery and intentional indexing restrictions", () => {
  const meta = withPageSocial({ title: "Conferma", robots: { index: false }, openGraph: { images: ["https://www.gmconsulting.one/custom.png"] } })
  assert.deepEqual(meta.robots, { index: false })
  assert.deepEqual(meta.openGraph?.images, ["https://www.gmconsulting.one/custom.png"])
})

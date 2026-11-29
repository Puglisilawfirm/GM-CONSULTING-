import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { readdirSync } from "node:fs"
import { isGoogleAnalyticsPublicPath } from "../src/lib/google-analytics"
import { insights } from "../src/lib/insights"
import { solutionLandings } from "../src/lib/landings/solutions"

describe("GA4 public route coverage", () => {
  it("covers every published static page and all registered article and solution slugs", () => {
    const pages = readdirSync("src/app", {recursive:true}).map(String).filter(p=>p.endsWith("page.tsx"))
    for (const page of pages) {
      const route = "/" + page.replaceAll("\\", "/").replace(/(^|\/)page\.tsx$/, "")
      if (route.includes("[") || route.startsWith("/_")) continue
      assert.equal(isGoogleAnalyticsPublicPath(route.replace(/\/$/, "") || "/"), true, route)
    }
    for (const item of insights) assert.equal(isGoogleAnalyticsPublicPath("/insights/" + item.slug), true)
    for (const item of solutionLandings) assert.equal(isGoogleAnalyticsPublicPath("/soluzioni/" + item.slug), true)
    for (const path of ["/_debug/logo", "/api/assessment", "/dashboard", "/insights/user@example.com"])
      assert.equal(isGoogleAnalyticsPublicPath(path), false)
  })
})

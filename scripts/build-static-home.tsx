import fs from "node:fs"
import path from "node:path"
import assert from "node:assert/strict"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { build } from "esbuild"
import { JSDOM } from "jsdom"
import { loadEnvConfig } from "@next/env"
import { CookieBanner } from "../src/components/CookieBanner"
import { SiteHeader } from "../src/components/site-header"

async function main() {
  const root = process.cwd()
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).name, "gm-consulting")
  // Match Next's production .env precedence in this separate build process.
  loadEnvConfig(root, false)
  const assetDirectory = path.join(root, "public", "gm-home")
  fs.mkdirSync(assetDirectory, { recursive: true })
  // Only remove this generator's hashed files; never recurse or touch source files.
  for (const name of fs.readdirSync(assetDirectory)) {
    if (/^(home|part)-[A-Z0-9]+\.js$/.test(name) || name === "manifest.json") fs.unlinkSync(path.join(assetDirectory, name))
  }

  const publicEnvironment = Object.fromEntries([
    "NEXT_PUBLIC_SITE_ANALYTICS_ENABLED", "NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  ].map((key) => [`process.env.${key}`, JSON.stringify(process.env[key] ?? "")]))
  const result = await build({
    absWorkingDir: root,
    entryPoints: { home: "src/static-home/client.ts" },
    outdir: assetDirectory,
    entryNames: "home-[hash]",
    chunkNames: "part-[hash]",
    bundle: true,
    splitting: true,
    format: "esm",
    platform: "browser",
    target: ["es2020"],
    minify: true,
    metafile: true,
    define: { ...publicEnvironment, "process.env.NODE_ENV": '"production"' },
  })
  const outputs = result.metafile!.outputs
  const entry = Object.entries(outputs).find(([, info]) => info.entryPoint === "src/static-home/client.ts")?.[0]
  assert.ok(entry, "Missing homepage entry")
  const visited = new Set<string>()
  function initialBytes(file: string): number {
    if (visited.has(file)) return 0
    visited.add(file)
    const info = outputs[file]
    assert.ok(info, `Missing initial output ${file}`)
    return info.bytes + info.imports.filter((x) => x.kind !== "dynamic-import" && !x.external).reduce((sum, x) => sum + initialBytes(x.path), 0)
  }
  const runtimeBytes = initialBytes(entry)
  assert.ok(runtimeBytes < 20_000, `Homepage runtime grew to ${runtimeBytes} bytes`)
  // pnpm stores peer dependency names in directory suffixes; inspect the actual
  // package segment rather than mistaking that metadata for a bundled module.
  assert.ok(!Object.keys(result.metafile!.inputs).some((name) => /(?:^|\/)node_modules\/(?:react|react-dom|react-hook-form)(?:\/|$)/.test(name.replaceAll("\\", "/"))), "Homepage controller must not bundle React or the form framework")

  const original = fs.readFileSync(path.join(root, ".next", "server", "app", "index.html"), "utf8")
  const dom = new JSDOM(original)
  const doc = dom.window.document
  const originalMain = doc.querySelector("main")!.textContent
  const originalTitle = doc.title
  const originalCanonical = doc.querySelector('link[rel="canonical"]')!.getAttribute("href")
  const structuredData = Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).map((x) => x.textContent)
  let cssBytes = 0
  const criticalFonts = new Set<string>()
  for (const link of Array.from(doc.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'))) {
    const cssPath = new URL(link.getAttribute("href")!, "https://www.gmconsulting.one").pathname
    assert.ok(cssPath.startsWith("/_next/static/"), "Unexpected external stylesheet")
    // Keep the brand fonts preloaded, but don't trigger a late second layout on
    // a cold/slow visit. The existing metric-adjusted fallbacks remain readable.
    const css = fs.readFileSync(path.join(root, ".next", cssPath.slice("/_next/".length)), "utf8").replace(/font-display:swap/g, "font-display:optional")
    for (const face of Array.from(css.matchAll(/@font-face\{([^}]+)\}/g))) {
      if (/font-family:__(?:inter|playfair)_/.test(face[1]) && /font-style:normal/.test(face[1])) {
        const href = face[1].match(/src:url\(([^)]+)\)/)?.[1]
        if (href) criticalFonts.add(href)
      }
    }
    assert.ok(!css.toLowerCase().includes("</style"), "Unsafe stylesheet content")
    const style = doc.createElement("style")
    style.dataset.gmHomeStyles = ""
    style.textContent = css
    cssBytes += Buffer.byteLength(css)
    link.replaceWith(style)
  }
  assert.ok(cssBytes > 0, "No stylesheet in production render")
  // Reserve eager font loading for the initial body copy and normal headline.
  // Italic and decorative mono fonts remain available through the same CSS.
  assert.equal(criticalFonts.size, 2, "Review critical font discovery after a font change")
  for (const preload of Array.from(doc.querySelectorAll('link[rel="preload"][as="font"]'))) {
    if (!criticalFonts.has(preload.getAttribute("href")!)) preload.remove()
  }
  for (const script of Array.from(doc.querySelectorAll("script"))) {
    if (script.type === "application/ld+json" || script.hasAttribute("data-gm-consent-bootstrap")) continue
    assert.ok(script.getAttribute("src")?.startsWith("/_next/") || script.textContent?.includes("self.__next_f"), "Unexpected script requires an explicit static-home integration")
    script.remove()
  }
  doc.querySelectorAll('link[as="script"]').forEach((link) => link.remove())
  assert.equal(doc.querySelectorAll("script[data-gm-consent-bootstrap]").length, 1)
  assert.ok(!Array.from(doc.querySelectorAll("script")).some((script) => script.textContent?.includes("self.__next_f")), "Next hydration data must not execute in the static homepage")
  const inlineJavaScriptBytes = Array.from(doc.querySelectorAll("script")).filter((script) => script.type !== "application/ld+json").reduce((sum, script) => sum + Buffer.byteLength(script.textContent ?? ""), 0)
  assert.ok(runtimeBytes + inlineJavaScriptBytes < 20_000, "Initial script budget includes the inline consent bootstrap")

  function template(id: string, html: string) {
    const element = doc.createElement("template")
    element.id = id
    element.innerHTML = html
    doc.body.append(element)
  }
  template("gm-cookie-preferences", renderToStaticMarkup(<CookieBanner initialPreferences />))
  const header = new JSDOM(renderToStaticMarkup(<SiteHeader initialDrawerOpen />))
  template("gm-mobile-menu", header.window.document.querySelector("[data-static-mobile-menu]")!.outerHTML)
  template("gm-menu-close-icon", header.window.document.querySelector("[data-static-mobile-toggle] svg")!.outerHTML)
  template("gm-menu-open-icon", doc.querySelector("[data-static-mobile-toggle] svg")!.outerHTML)

  doc.documentElement.setAttribute("data-gm-static-home", "")
  const source = process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA ?? "local"
  doc.documentElement.setAttribute("data-gm-home-source", source)
  const script = doc.createElement("script")
  script.type = "module"
  script.src = `/gm-home/${path.basename(entry)}`
  doc.body.append(script)
  assert.equal(doc.querySelector("main")!.textContent, originalMain, "Homepage content changed")
  assert.equal(doc.title, originalTitle)
  assert.equal(doc.querySelector('link[rel="canonical"]')!.getAttribute("href"), originalCanonical)
  assert.deepEqual(Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).map((x) => x.textContent), structuredData)
  assert.equal(doc.querySelectorAll('script[src^="/_next/"]').length, 0)
  assert.ok(doc.querySelector('[data-gm-cookie-banner] [data-consent-action="reject"]'))
  assert.ok(doc.querySelector('form[data-newsletter-form] input[name="consensoNewsletter"][required]'))

  const html = dom.serialize()
  fs.writeFileSync(path.join(root, "public", "gm-home.html"), html)
  const manifest = { source, generatedAt: new Date().toISOString(), htmlBytes: Buffer.byteLength(html), cssBytes, initialJavaScriptBytes: runtimeBytes + inlineJavaScriptBytes, inlineJavaScriptBytes, initialScripts: Array.from(visited), entry: script.getAttribute("src"), deferredChunks: Object.keys(outputs).filter((x) => !visited.has(x)) }
  fs.writeFileSync(path.join(assetDirectory, "manifest.json"), JSON.stringify(manifest, null, 2))
  header.window.close()
  dom.window.close()
  console.log(JSON.stringify({ staticHomepage: "/", ...manifest }, null, 2))
}

void main().catch((error) => { console.error(error); process.exitCode = 1 })

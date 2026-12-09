// Fails when the build emits pages without article content (e.g. after a broken preact update).
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

const dir = process.argv[2] ?? "public"
const pages = []
const walk = (d) => {
  for (const name of readdirSync(d)) {
    const p = join(d, name)
    if (statSync(p).isDirectory()) {
      if (name !== "tags") walk(p) // tag listings have no article body
    } else if (name.endsWith(".html") && name !== "404.html") {
      const html = readFileSync(p, "utf8")
      if (!html.includes('http-equiv="refresh"')) pages.push({ p, html }) // skip alias redirects
    }
  }
}
walk(dir)

const empty = pages
  .filter(({ html }) => {
    const article = html.match(/<article[\s\S]*?<\/article>/)
    return !article || article[0].replace(/<[^>]+>/g, "").trim().length === 0
  })
  .map(({ p }) => p)

console.log(`${pages.length} pages, ${empty.length} without article content`)
if (pages.length === 0 || empty.length > pages.length * 0.1) {
  console.error("Smoke test failed. Examples:", empty.slice(0, 5))
  process.exit(1)
}

// Prerenders each page into static HTML after `vite build`, so search engines
// and link previews see the content without running JavaScript.
//
//   dist/index.html        → /
//   dist/impressum.html    → /impressum
//   dist/datenschutz.html  → /datenschutz
//
// Cloudflare Pages serves `/impressum` from `impressum.html`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist`
const ssrEntry = `${root}dist-ssr/entry-server.js`

const { render, prerenderPaths } = await import(ssrEntry)
const template = await readFile(`${dist}/index.html`, 'utf8')

const SITE = 'https://www.formabyangelina.ch'

/** Per-page <head> overrides; the home page keeps index.html as written. */
const heads = {
  '/impressum': {
    title: 'Impressum – Forma by Angelina',
    description: 'Impressum von Forma by Angelina, Personal Training in Zürich.',
  },
  '/datenschutz': {
    title: 'Datenschutzerklärung – Forma by Angelina',
    description: 'Wie Forma by Angelina Personendaten bei Website-Besuch, Terminbuchung und Zahlung bearbeitet.',
  },
}

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function replaceOnce(html, pattern, replacement, label) {
  const found = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html)
  if (!found) throw new Error(`prerender: ${label} not found in index.html`)
  return html.replace(pattern, replacement)
}

function withHead(html, path) {
  const head = heads[path]
  if (!head) return html
  const url = `${SITE}${path}`
  const title = escapeAttr(head.title)
  const description = escapeAttr(head.description)
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>')
  html = replaceOnce(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`, 'meta description')
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical')
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url')
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`, 'og:title')
  html = replaceOnce(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`, 'og:description')
  html = replaceOnce(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`, 'twitter:title')
  html = replaceOnce(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${description}$2`, 'twitter:description')
  // The business JSON-LD belongs on the home page only.
  html = html.replace(/\s*<!-- Structured data: local business -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  return html
}

for (const path of prerenderPaths) {
  const app = render(path)
  let html = replaceOnce(template, '<div id="root"></div>', `<div id="root">${app}</div>`, '#root')
  html = withHead(html, path)
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  await writeFile(`${dist}/${file}`, html)
  console.log(`prerendered ${path} → dist/${file}`)
}

await rm(`${root}dist-ssr`, { recursive: true, force: true })

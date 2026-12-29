import type { LegalDocId } from '@/content/legal'

/** The site's pages. Everything except the legal pages renders the home page. */
export type Page = { kind: 'home' } | { kind: 'legal'; doc: LegalDocId }

export const legalPaths: Record<LegalDocId, string> = {
  impressum: '/impressum',
  privacy: '/datenschutz',
}

/** All paths that get their own prerendered HTML file. */
export const prerenderPaths = ['/', ...Object.values(legalPaths)]

export function pageForPath(pathname: string): Page {
  const path = pathname.replace(/\/+$/, '').replace(/\.html$/, '') || '/'
  for (const [doc, docPath] of Object.entries(legalPaths)) {
    if (path === docPath) return { kind: 'legal', doc: doc as LegalDocId }
  }
  return { kind: 'home' }
}

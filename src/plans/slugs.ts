/** URL segments of the plan pages. Each has its own HTML entry at `/<slug>/`. */
export const PLAN_SLUGS = ['glute_reconstruction'] as const

/**
 * Plans are served from `/<slug>/`. A dev server or a host with an SPA fallback
 * answers `/<slug>` (no trailing slash) with the home page instead, so the home
 * entry forwards it. Returns the path to forward to, or `null`.
 */
export function planRedirect(pathname: string): string | null {
  if (pathname.endsWith('/')) return null
  const slug = pathname.slice(1)
  return (PLAN_SLUGS as readonly string[]).includes(slug) ? `/${slug}/` : null
}

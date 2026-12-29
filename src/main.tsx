import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from '@/i18n'
import { planRedirect } from '@/plans/slugs'
import { pageForPath } from '@/routes'

// `/glute_reconstruction` → `/glute_reconstruction/` when a host serves the home page for it.
const planPath = planRedirect(window.location.pathname)
if (planPath) window.location.replace(planPath + window.location.search + window.location.hash)

// The build prerenders each page into #root (see scripts/prerender.mjs).
// createRoot replaces that markup on load, so the stored language and theme
// apply without hydration mismatches.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <App page={pageForPath(window.location.pathname)} />
    </I18nProvider>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from '@/i18n'
import { pageForPath } from '@/routes'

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

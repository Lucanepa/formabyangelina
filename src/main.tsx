import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from '@/i18n'
import { planRedirect } from '@/plans/slugs'

// `/glute_reconstruction` → `/glute_reconstruction/` when a host serves the home page for it.
const planPath = planRedirect(window.location.pathname)
if (planPath) window.location.replace(planPath + window.location.search + window.location.hash)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { I18nProvider } from '@/i18n'
import { PlanPage } from './PlanPage'
import { gluteReconstruction } from './glute-reconstruction'

// Entry for /glute_reconstruction/ (see glute_reconstruction/index.html).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <PlanPage plan={gluteReconstruction} />
    </I18nProvider>
  </StrictMode>,
)

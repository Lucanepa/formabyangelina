import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { I18nProvider } from '@/i18n'
import { pageForPath } from '@/routes'

export { prerenderPaths, legalPaths } from '@/routes'

/** Render a page to static HTML in the default language (German). */
export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <I18nProvider>
        <App page={pageForPath(path)} />
      </I18nProvider>
    </StrictMode>,
  )
}

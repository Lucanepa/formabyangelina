import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { SiteFooter } from './SiteFooter'
import { I18nProvider } from '@/i18n'

describe('SiteFooter', () => {
  afterEach(cleanup)

  it('links the email address in the contact section and the Impressum', () => {
    render(
      <I18nProvider>
        <SiteFooter />
      </I18nProvider>,
    )
    const links = screen.getAllByRole('link', { name: 'info@formabyangelina.ch' })
    expect(links).toHaveLength(2)
    for (const link of links) {
      expect(link).toHaveAttribute('href', 'mailto:info@formabyangelina.ch')
    }
  })
})

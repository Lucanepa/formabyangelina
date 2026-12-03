import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { LegalPage } from './LegalPage'
import { I18nProvider } from '@/i18n'
import { legal, type LegalDetails } from '@/config/legal'

const complete: LegalDetails = {
  ...legal,
  street: 'Musterstrasse 1',
  postalCode: '8000',
  email: 'hallo@example.ch',
  uid: 'CHE-123.456.789',
}

function renderPage(doc: 'impressum' | 'privacy', details?: LegalDetails) {
  return render(
    <I18nProvider>
      <LegalPage doc={doc} details={details} />
    </I18nProvider>,
  )
}

describe('LegalPage', () => {
  it('renders the Impressum with the business name and owner', () => {
    renderPage('impressum', complete)
    expect(screen.getByRole('heading', { level: 1, name: 'Impressum' })).toBeInTheDocument()
    expect(screen.getAllByText(/Angelina Bogner/).length).toBeGreaterThan(0)
    expect(screen.getByText('Musterstrasse 1', { exact: false })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'hallo@example.ch' })).toHaveAttribute(
      'href',
      'mailto:hallo@example.ch',
    )
    expect(screen.queryByTestId('legal-missing')).not.toBeInTheDocument()
  })

  it('marks details that are still missing', () => {
    renderPage('impressum', { ...complete, street: '', email: '' })
    const missing = screen.getAllByTestId('legal-missing')
    expect(missing.map((m) => m.textContent)).toEqual(
      expect.arrayContaining(['[Strasse und Nr.]', '[E-Mail-Adresse]']),
    )
  })

  it('leaves out the UID section when the business has no UID', () => {
    renderPage('impressum', { ...complete, uid: null })
    expect(screen.queryByText(/UID/)).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Unternehmens-Identifikationsnummer' }),
    ).not.toBeInTheDocument()
  })

  it('renders the privacy policy with the processors and a last-updated date', () => {
    renderPage('privacy', complete)
    expect(screen.getByRole('heading', { level: 1, name: 'Datenschutzerklärung' })).toBeInTheDocument()
    expect(screen.getByText(/Stand: \d{2}\.\d{2}\.\d{4}/)).toBeInTheDocument()
    for (const name of ['Terminbuchung', 'Zahlungen', 'Deine Rechte']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'cal.com/privacy' })).toHaveAttribute(
      'href',
      'https://cal.com/privacy',
    )
  })
})

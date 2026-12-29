import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Services } from './Services'
import { I18nProvider } from '@/i18n'
import { services } from '@/config/booking'

function renderServices() {
  return render(
    <I18nProvider>
      <Services />
    </I18nProvider>,
  )
}

describe('Services', () => {
  it('renders all four services', () => {
    renderServices()
    const items = screen.getAllByTestId(/^service-/)
    expect(items).toHaveLength(4)
    expect(items).toHaveLength(services.length)
  })

  it('renders the four service names (German default)', () => {
    renderServices()
    expect(screen.getByText('Personal Training')).toBeInTheDocument()
    expect(screen.getByText('Ernährungscoaching')).toBeInTheDocument()
    expect(screen.getByText('Yoga')).toBeInTheDocument()
    expect(screen.getByText('Physiotherapie & Faszien-Release')).toBeInTheDocument()
  })

  it('shows the hourly rate and one link to the booking section', () => {
    renderServices()
    expect(screen.getByText(/CHF 100 pro Stunde/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Termin buchen' })).toHaveAttribute('href', '#booking')
  })
})

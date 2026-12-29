import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { About } from './About'
import { I18nProvider } from '@/i18n'

describe('About', () => {
  it('lists her training, experience, courses and EMR recognition (German default)', () => {
    render(
      <I18nProvider>
        <About />
      </I18nProvider>,
    )
    expect(screen.getByText('Ausbildung & Erfahrung')).toBeInTheDocument()
    const items = within(screen.getByTestId('about-credentials')).getAllByRole('listitem')
    expect(items).toHaveLength(5)
    expect(screen.getByText(/Abschluss 2012 in Bayern/)).toBeInTheDocument()
    expect(screen.getByText(/EMR-anerkannt/)).toBeInTheDocument()
    expect(screen.getByText(/AirYoga/)).toBeInTheDocument()
    expect(screen.getByText(/SAFS/)).toBeInTheDocument()
  })
})

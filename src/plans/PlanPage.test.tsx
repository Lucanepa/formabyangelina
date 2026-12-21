import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { PlanPage } from './PlanPage'
import { gluteReconstruction } from './glute-reconstruction'
import { I18nProvider, LANGUAGES } from '@/i18n'

function renderPlan() {
  return render(
    <I18nProvider>
      <PlanPage plan={gluteReconstruction} />
    </I18nProvider>,
  )
}

describe('PlanPage — glute reconstruction', () => {
  beforeEach(() => {
    window.localStorage.clear()
    // jsdom has no matchMedia; useDarkMode reads it on first render.
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    })) as unknown as typeof window.matchMedia
  })

  it('renders the German plan by default', () => {
    renderPlan()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Glute-Aufbauphase')
    expect(screen.getByTestId('plan-disclaimer')).toHaveTextContent('keine medizinische Beratung')
  })

  it('renders every section with an anchor', () => {
    renderPlan()
    const sections = screen.getAllByTestId('plan-section')
    expect(sections).toHaveLength(gluteReconstruction.content.de.sections.length)
    for (const s of gluteReconstruction.content.de.sections) {
      expect(document.getElementById(s.id)).not.toBeNull()
    }
  })

  it('shows every training day with all its exercises', () => {
    renderPlan()
    const block = gluteReconstruction.content.de.sections
      .flatMap((s) => s.blocks)
      .find((b) => b.kind === 'days')
    if (block?.kind !== 'days') throw new Error('plan has no training days')
    const days = screen.getAllByTestId('plan-day')
    expect(days).toHaveLength(block.days.length)
    days.forEach((day, i) => {
      // desktop table: header row + one row per exercise
      expect(within(day).getAllByRole('row')).toHaveLength(block.days[i].rows.length + 1)
    })
  })

  it('links booking back to the home page', () => {
    renderPlan()
    for (const link of screen.getAllByRole('link', { name: /Termin buchen/ })) {
      expect(link).toHaveAttribute('href', '/#booking')
    }
  })

  it('keeps both languages structurally in step', () => {
    const [first, ...rest] = LANGUAGES.map((l) => gluteReconstruction.content[l])
    const shape = (c: typeof first) =>
      c.sections.map((s) => [
        s.id,
        s.blocks.map((b) => {
          if (b.kind === 'table') return `table:${b.rows.length}x${b.head.length}`
          if (b.kind === 'days') return `days:${b.days.map((d) => d.rows.length).join(',')}`
          if (b.kind === 'meals') return `meals:${b.meals.map((m) => m.items.length).join(',')}`
          if (b.kind === 'list') return `list:${b.items.length}`
          return b.kind
        }),
      ])
    for (const other of rest) {
      expect(shape(other)).toEqual(shape(first))
      expect(other.stats).toHaveLength(first.stats.length)
    }
  })
})

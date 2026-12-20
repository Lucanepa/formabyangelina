import { useEffect } from 'react'
import type * as React from 'react'
import { ArrowLeft, Info } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { LogoLockup } from '@/components/Logo'
import { LanguageToggle } from '@/components/LanguageToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { SiteFooter } from '@/components/sections/SiteFooter'
import { useDarkMode } from '@/hooks/useDarkMode'
import { useI18n } from '@/i18n'
import type { Plan, PlanBlock } from './types'

/** Booking lives on the home page, so plan pages link back to it. */
const BOOKING_HREF = '/#booking'

/** Column widths for the training-day tables, so the days line up with each other. */
const DAY_COLUMNS = ['40%', '26%', '17%', '17%']

function DataTable({
  head,
  rows,
  columns,
}: {
  head: string[]
  rows: string[][]
  columns?: string[]
}) {
  return (
    <Table className={columns ? 'table-fixed' : undefined}>
      {columns && (
        <colgroup>
          {columns.map((width, i) => (
            <col key={i} style={{ width }} />
          ))}
        </colgroup>
      )}
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {head.map((h) => (
            <TableHead key={h} className="text-muted-foreground">
              {h}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row[0]} className="hover:bg-transparent">
            {row.map((cell, i) => (
              <TableCell
                key={i}
                className={
                  i === 0
                    ? 'min-w-32 py-3 align-top font-medium whitespace-normal'
                    : 'min-w-24 py-3 align-top whitespace-normal text-muted-foreground'
                }
              >
                {cell}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/**
 * Phone layout for a table: one entry per row, titled by its first cell, with
 * the other cells labelled by their column heading. `sideBySide` puts short
 * values (sets, rest) next to each other; otherwise they stack.
 */
function StackedRows({
  head,
  rows,
  sideBySide = false,
}: {
  head: string[]
  rows: string[][]
  sideBySide?: boolean
}) {
  return (
    <ul className="divide-y divide-border">
      {rows.map(([title, ...values]) => (
        <li key={title} className="py-3 first:pt-0 last:pb-0">
          <p className="font-medium">{title}</p>
          <dl className={sideBySide ? 'mt-2 grid grid-cols-3 gap-3 text-sm' : 'mt-2 space-y-2 text-sm'}>
            {values.map((value, i) => (
              <div key={i}>
                <dt className="text-xs text-muted-foreground">{head[i + 1]}</dt>
                <dd className={sideBySide ? 'mt-0.5 tabular-nums' : 'mt-0.5 text-muted-foreground'}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  )
}

function Block({ block }: { block: PlanBlock }) {
  switch (block.kind) {
    case 'text':
      return <p className="max-w-prose text-muted-foreground">{block.text}</p>

    case 'heading':
      return <h3 className="pt-2 text-lg font-semibold tracking-tight">{block.text}</h3>

    case 'note':
      return (
        <p className="flex max-w-prose gap-2.5 rounded-lg bg-secondary/50 p-4 text-sm text-secondary-foreground">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" weight="bold" />
          <span>{block.text}</span>
        </p>
      )

    case 'list': {
      const List = block.ordered ? 'ol' : 'ul'
      return (
        <List
          className={`max-w-prose space-y-2 pl-5 text-muted-foreground marker:text-primary ${
            block.ordered ? 'list-decimal' : 'list-disc'
          }`}
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      )
    }

    case 'table': {
      // Tables with three or more columns do not fit a phone: stack them there.
      const stackOnPhones = block.head.length > 2
      return (
        <Card className="rounded-xl shadow-card">
          {stackOnPhones && (
            <CardContent className="p-6 sm:hidden">
              <StackedRows head={block.head} rows={block.rows} />
            </CardContent>
          )}
          <CardContent className={stackOnPhones ? 'hidden p-4 sm:block' : 'p-2 sm:p-4'}>
            <DataTable head={block.head} rows={block.rows} />
          </CardContent>
        </Card>
      )
    }

    case 'days':
      return (
        <div className="grid grid-cols-1 gap-5" data-testid="plan-days">
          {block.days.map((d) => (
            <Card key={d.day} data-testid="plan-day" className="rounded-xl shadow-card">
              <CardHeader className="pb-2">
                <CardTitle>{d.day}</CardTitle>
              </CardHeader>
              {/* Phones: one stacked entry per exercise, so nothing scrolls sideways. */}
              <CardContent className="pt-0 sm:hidden">
                <StackedRows head={block.head} rows={d.rows} sideBySide />
              </CardContent>
              <CardContent className="hidden p-4 pt-0 sm:block">
                <DataTable head={block.head} rows={d.rows} columns={DAY_COLUMNS} />
              </CardContent>
            </Card>
          ))}
        </div>
      )

    case 'meals':
      return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {block.meals.map((m) => (
            <Card key={m.name} className="rounded-xl shadow-card">
              <CardHeader className="pb-3">
                <CardTitle>{m.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground marker:text-primary">
                  {m.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      )
  }
}

export function PlanPage({ plan }: { plan: Plan }) {
  const { dark, toggle } = useDarkMode()
  const { lang, t } = useI18n()
  const content = plan.content[lang]

  useEffect(() => {
    document.title = `${content.title} – Forma by Angelina`
  }, [content.title])

  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <a href="/" aria-label="Forma by Angelina" className="flex items-center">
            <LogoLockup className="h-12 w-auto text-foreground" />
          </a>
          <div className="flex items-center gap-1.5">
            <LanguageToggle />
            <ThemeToggle dark={dark} onToggle={toggle} />
            <Button asChild className="ml-1">
              <a href={BOOKING_HREF}>{t('nav.book')}</a>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <div className="bg-linear-to-b/oklch from-secondary/40 to-transparent">
          <section className="mx-auto max-w-5xl px-5 pt-12 pb-10 sm:pt-16" data-testid="plan-hero">
            <a
              href="/"
              className="rise-in mb-6 inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground"
              style={{ '--i': 0 } as React.CSSProperties}
            >
              <ArrowLeft aria-hidden className="size-4" weight="bold" /> {t('plan.back')}
            </a>
            <div>
              <Badge
                variant="secondary"
                className="rise-in mb-5"
                style={{ '--i': 1 } as React.CSSProperties}
              >
                {content.eyebrow}
              </Badge>
            </div>
            <h1
              className="rise-in max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
              style={{ '--i': 2 } as React.CSSProperties}
            >
              {content.title}
            </h1>
            <p
              className="rise-in mt-5 max-w-xl text-lg text-muted-foreground"
              style={{ '--i': 3 } as React.CSSProperties}
            >
              {content.summary}
            </p>

            <dl
              className="rise-in mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3"
              style={{ '--i': 4 } as React.CSSProperties}
              data-testid="plan-stats"
            >
              {content.stats.map((s) => (
                <div key={s.label} className="rounded-xl border bg-card p-4 shadow-card">
                  <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {s.label}
                  </dt>
                  <dd className="mt-1 font-semibold tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <nav aria-label={t('plan.contents')} className="mx-auto max-w-5xl px-5">
          <ul className="flex flex-wrap gap-2 border-y border-border/60 py-4 text-sm">
            {content.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-9 items-center rounded-md px-3 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {content.sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            data-testid="plan-section"
            className="mx-auto max-w-5xl scroll-mt-24 px-5 py-10"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h2>
              {s.lead && <p className="mt-2 max-w-prose text-muted-foreground">{s.lead}</p>}
            </div>
            <div className="space-y-5">
              {s.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          </section>
        ))}

        <section className="mx-auto max-w-5xl px-5 pt-4 pb-16">
          <div className="rounded-xl border bg-card/60 p-6">
            <h2 className="text-sm font-semibold">{t('plan.disclaimerTitle')}</h2>
            <p className="mt-2 max-w-prose text-sm text-muted-foreground" data-testid="plan-disclaimer">
              {content.disclaimer}
            </p>
            <Button asChild variant="outline" className="mt-5">
              <a href={BOOKING_HREF}>{t('plan.cta')}</a>
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter bookingHref={BOOKING_HREF} />
    </div>
  )
}

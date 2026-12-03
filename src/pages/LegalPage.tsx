import { Fragment, type ReactNode } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import { legal, privacyUpdated, type LegalDetails } from '@/config/legal'
import { legalDocs, type Block, type LegalDocId } from '@/content/legal'
import { useI18n, type Language } from '@/i18n'
import { formatDate } from '@/lib/utils'

const PLACEHOLDER_LABELS: Record<Language, Record<string, string>> = {
  de: {
    street: 'Strasse und Nr.',
    postalCode: 'PLZ',
    city: 'Ort',
    email: 'E-Mail-Adresse',
    uid: 'UID, z. B. CHE-123.456.789',
  },
  en: {
    street: 'Street and no.',
    postalCode: 'Postcode',
    city: 'Town',
    email: 'Email address',
    uid: 'UID, e.g. CHE-123.456.789',
  },
}

function fieldValue(name: string, details: LegalDetails, lang: Language): string | null | undefined {
  switch (name) {
    case 'business':
      return details.businessName
    case 'owner':
      return details.owner
    case 'street':
      return details.street
    case 'postalCode':
      return details.postalCode
    case 'city':
      return details.city
    case 'country':
      return details.country[lang]
    case 'email':
      return details.email
    case 'uid':
      return details.uid
    case 'updated':
      return formatDate(privacyUpdated)
    default:
      return undefined
  }
}

const TOKEN = /\{(\w+)\}|(https?:\/\/[^\s]+)/g

/** Fill `{field}` placeholders and turn URLs into links. */
function renderText(text: string, details: LegalDetails, lang: Language): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0
    if (index > last) out.push(text.slice(last, index))
    const [whole, field, url] = match
    if (url) {
      out.push(
        <a key={index} href={url} className="text-foreground underline underline-offset-4" target="_blank" rel="noreferrer">
          {url.replace(/^https?:\/\/(www\.)?/, '')}
        </a>,
      )
    } else {
      const value = fieldValue(field, details, lang)
      if (value === undefined) {
        out.push(whole)
      } else if (field === 'email' && value) {
        out.push(
          <a key={index} href={`mailto:${value}`} className="text-foreground underline underline-offset-4">
            {value}
          </a>,
        )
      } else if (value) {
        out.push(value)
      } else {
        out.push(
          <mark key={index} data-testid="legal-missing" className="rounded bg-accent px-1 text-accent-foreground">
            [{PLACEHOLDER_LABELS[lang][field] ?? field}]
          </mark>,
        )
      }
    }
    last = index + whole.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

/** The UID line is dropped entirely when the business has no UID (`uid: null`). */
function isHidden(text: string, details: LegalDetails): boolean {
  return details.uid === null && text.includes('{uid}')
}

function BlockView({ block, details, lang }: { block: Block; details: LegalDetails; lang: Language }) {
  if (typeof block === 'string') {
    if (isHidden(block, details)) return null
    return <p>{renderText(block, details, lang)}</p>
  }
  if ('lines' in block) {
    return (
      <address className="not-italic">
        {block.lines.map((line, i) => (
          <Fragment key={i}>
            {renderText(line, details, lang)}
            {i < block.lines.length - 1 && <br />}
          </Fragment>
        ))}
      </address>
    )
  }
  return (
    <ul className="list-disc space-y-1 pl-5">
      {block.list.map((item, i) => (
        <li key={i}>{renderText(item, details, lang)}</li>
      ))}
    </ul>
  )
}

export function LegalPage({ doc, details = legal }: { doc: LegalDocId; details?: LegalDetails }) {
  const { lang, t } = useI18n()
  const content = legalDocs[lang][doc]
  const sections = content.sections.filter(
    (s) => !s.blocks.every((b) => typeof b === 'string' && isHidden(b, details)),
  )

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16" data-testid={`legal-${doc}`}>
      <a
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> {t('legal.back')}
      </a>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{content.title}</h1>
      {content.meta && (
        <p className="mt-2 text-sm text-muted-foreground">{renderText(content.meta, details, lang)}</p>
      )}
      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg font-semibold">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-muted-foreground">
              {section.blocks.map((block, i) => (
                <BlockView key={i} block={block} details={details} lang={lang} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  )
}

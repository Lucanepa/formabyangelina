import type { Language } from '@/i18n'

/**
 * A plan is a standalone, bilingual content page (e.g. a 12-week training plan)
 * served at its own URL. Content lives next to this file as typed data, one
 * object per language, and is rendered by `PlanPage`.
 */
export type PlanBlock =
  | { kind: 'text'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'note'; text: string }
  | { kind: 'list'; ordered?: boolean; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'days'; head: string[]; days: { day: string; rows: string[][] }[] }
  | { kind: 'meals'; meals: { name: string; items: string[] }[] }

export interface PlanSection {
  /** Anchor id — keep it identical across languages. */
  id: string
  title: string
  lead?: string
  blocks: PlanBlock[]
}

export interface PlanContent {
  eyebrow: string
  title: string
  summary: string
  /** Headline numbers shown under the title. */
  stats: { label: string; value: string }[]
  sections: PlanSection[]
  disclaimer: string
}

export interface Plan {
  /** URL path segment the plan is served at, e.g. `glute_reconstruction`. */
  slug: string
  content: Record<Language, PlanContent>
}

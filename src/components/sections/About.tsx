import { Briefcase, Certificate, FlowerLotus, ForkKnife, GraduationCap, Person } from '@phosphor-icons/react'
import { useT } from '@/i18n'

const credentials = [
  { key: 'education', Icon: GraduationCap },
  { key: 'experience', Icon: Briefcase },
  { key: 'yoga', Icon: FlowerLotus },
  { key: 'nutrition', Icon: ForkKnife },
  { key: 'emr', Icon: Certificate },
] as const

export function About() {
  const t = useT()
  return (
    <section id="about" className="scroll-mt-20 bg-card/60">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center">
        {/* Photo placeholder — swap in a real portrait of Angelina (e.g. /about.jpg). */}
        <div
          className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-muted"
          role="img"
          aria-label={t('about.imageAlt')}
        >
          <div className="grid h-full place-items-center text-muted-foreground/50">
            <Person className="size-20" weight="duotone" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('about.title')}</h2>
          <p className="mt-4 max-w-prose text-justify hyphens-auto text-muted-foreground">{t('about.bio')}</p>

          <h3 className="mt-8 text-lg font-semibold tracking-tight">
            {t('about.credentialsTitle')}
          </h3>
          <ul className="mt-3 space-y-3" data-testid="about-credentials">
            {credentials.map(({ key, Icon }) => (
              <li key={key} className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                  <Icon className="size-4" weight="duotone" />
                </span>
                <span className="text-justify hyphens-auto">{t(`about.credentials.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

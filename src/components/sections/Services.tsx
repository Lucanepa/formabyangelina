import { Button } from '@/components/ui/button'
import { services, calcom, formatCHF } from '@/config/booking'
import { useT } from '@/i18n'

/** All four services book the same session, so price and booking link appear once. */
export function Services() {
  const t = useT()
  return (
    <section id="services" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <div className="reveal-on-scroll mb-8">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('services.title')}</h2>
        <p className="mt-1 text-muted-foreground">
          {t('services.subtitle', { price: formatCHF(calcom.hourlyCHF) })}
        </p>
      </div>

      <ul className="divide-y divide-border border-y border-border" data-testid="services">
        {services.map((s) => {
          const Icon = s.icon
          return (
            <li
              key={s.id}
              data-testid={`service-${s.id}`}
              className="grid gap-2 py-6 sm:grid-cols-[2fr_3fr] sm:gap-10"
            >
              <h3 className="flex items-start gap-3 text-lg leading-snug font-semibold tracking-tight">
                <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                {t(`services.${s.i18nKey}.title`)}
              </h3>
              <p className="max-w-prose text-muted-foreground">
                {t(`services.${s.i18nKey}.description`)}
              </p>
            </li>
          )
        })}
      </ul>

      <Button className="mt-8" asChild>
        <a href="#booking">{t('services.book')}</a>
      </Button>
    </section>
  )
}

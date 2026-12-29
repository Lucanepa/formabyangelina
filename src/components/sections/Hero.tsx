import type * as React from 'react'
import { Button } from '@/components/ui/button'
import { useT } from '@/i18n'

export function Hero() {
  const t = useT()
  return (
    <section className="mx-auto max-w-5xl px-5 pt-16 pb-12 sm:pt-24" data-testid="hero">
      <h1
        style={{ '--i': 0 } as React.CSSProperties}
        className="rise-in max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl"
      >
        {t('hero.title')}
      </h1>
      <p
        style={{ '--i': 1 } as React.CSSProperties}
        className="rise-in mt-6 max-w-xl text-xl leading-snug font-medium sm:text-2xl"
      >
        {t('hero.eyebrow')}
      </p>
      <p
        style={{ '--i': 2 } as React.CSSProperties}
        className="rise-in mt-3 max-w-xl text-lg text-muted-foreground"
      >
        {t('hero.tagline')}
      </p>
      <div
        style={{ '--i': 3 } as React.CSSProperties}
        className="rise-in mt-8 flex flex-wrap items-center gap-3"
      >
        <Button size="lg" asChild>
          <a href="#booking">{t('hero.cta')}</a>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <a href="#services">{t('nav.services')}</a>
        </Button>
      </div>
    </section>
  )
}

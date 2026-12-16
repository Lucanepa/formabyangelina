import type * as React from 'react'
import { ArrowRight, Sparkle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useT } from '@/i18n'

export function Hero() {
  const t = useT()
  return (
    <div className="bg-linear-to-b/oklch from-secondary/40 to-transparent">
    <section className="mx-auto max-w-5xl px-5 pt-16 pb-12 sm:pt-24" data-testid="hero">
      <Badge variant="secondary" className="rise-in mb-5 gap-1.5" style={{ "--i": 0 } as React.CSSProperties}>
        <Sparkle className="size-3.5" weight="bold" aria-hidden /> {t('hero.eyebrow')}
      </Badge>
      <h1 style={{ "--i": 1 } as React.CSSProperties} className="rise-in max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
        {t('hero.title')}
      </h1>
      <p style={{ "--i": 2 } as React.CSSProperties} className="rise-in mt-5 max-w-xl text-lg text-muted-foreground">{t('hero.tagline')}</p>
      <div style={{ "--i": 3 } as React.CSSProperties} className="rise-in mt-8 flex flex-wrap items-center gap-3">
        <Button size="lg" className="group pr-6" asChild>
          <a href="#booking" className="gap-2">
            {t('hero.cta')}{' '}
            <ArrowRight
              className="size-4 transition-transform duration-150 ease-out-strong group-hover:translate-x-0.5"
              weight="bold"
              aria-hidden
            />
          </a>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <a href="#services">{t('nav.services')}</a>
        </Button>
      </div>
    </section>
    </div>
  )
}

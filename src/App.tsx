import { useDarkMode } from '@/hooks/useDarkMode'
import { SiteHeader } from '@/components/sections/SiteHeader'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { About } from '@/components/sections/About'
import { Booking } from '@/components/sections/Booking'
import { Packages } from '@/components/sections/Packages'
import { SiteFooter } from '@/components/sections/SiteFooter'
import { LegalPage } from '@/pages/LegalPage'
import type { Page } from '@/routes'

export default function App({ page = { kind: 'home' } }: { page?: Page }) {
  const { dark, toggle } = useDarkMode()
  const home = page.kind === 'home'

  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <SiteHeader dark={dark} onToggleTheme={toggle} home={home} />
      <main>
        {page.kind === 'legal' ? (
          <LegalPage doc={page.doc} />
        ) : (
          <>
            <Hero />
            <Services />
            <About />
            <Booking dark={dark} />
            <Packages />
          </>
        )}
      </main>
      <SiteFooter bookingHref={home ? '#booking' : '/#booking'} />
    </div>
  )
}

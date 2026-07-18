import { Hono } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import {
  RuriPanel,
  RuriText,
  RuriButton,
  RuriThemeToggle,
  RuriThemeScript,
  RuriNav,
  RuriHero,
  RuriBento,
  RuriBentoItem
} from '../index'

const app = new Hono()

function renderPage(isNavOpen: boolean) {
  const links = [
    { href: '#', label: 'Systems' },
    { href: '#', label: 'Telemetry' },
    { href: '#', label: 'Diagnostics' }
  ]

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Ruri UI Demo</title>
        <RuriThemeScript />
        <script type="module" src="/src/client/main.ts"></script>
        <script src="https://unpkg.com/htmx.org@1.9.10"></script>
      </head>
      <body class={`${isNavOpen ? 'nav-open' : ''}`.trim()}>
        <RuriNav
          brand={<RuriText as="span" class="font-light tracking-widest text-sm font-sans uppercase text-ruriPrimary">🌌 Ruri.sys</RuriText>}
          links={links}
        >
          <RuriThemeToggle class="ml-4" />
        </RuriNav>

        <RuriHero
          title="Tactical Grid Interface"
          description="A zero-overhead cybernetic layout engine built for high-performance server-first applications."
        >
          <RuriButton>Initialize Systems</RuriButton>
          <RuriButton class="opacity-80">Sync Terminal</RuriButton>
        </RuriHero>

        <main class="max-w-7xl mx-auto px-6 mt-12 pb-16">
          <RuriText as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">Diagnostic Bento Grid</RuriText>
          <RuriBento class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RuriBentoItem title="Core Processor Status" class="md:col-span-2">
              <RuriText class="mb-4">
                Primary node telemetry running at nominal parameters. All thread schedulers verified.
              </RuriText>
              <RuriPanel title="Telemetry Stream" class="bg-black/25">
                <RuriText class="font-mono text-xs opacity-75">CPU LOAD: 14.2% | MEM: 4.8GB / 16.0GB</RuriText>
              </RuriPanel>
            </RuriBentoItem>
            
            <RuriBentoItem title="Memory Matrix">
              <RuriText class="mb-4">
                Virtual vectors mapped and ready for alignment logic.
              </RuriText>
              <RuriButton class="w-full text-xs">Purge Cache</RuriButton>
            </RuriBentoItem>

            <RuriBentoItem title="Log Terminal">
              <RuriText class="text-sm font-mono">
                [03:42:18] SYS: Init phase 1 complete.
                <br />
                [03:50:34] NET: Handshake successful.
              </RuriText>
            </RuriBentoItem>

            <RuriBentoItem title="Active Systems" class="md:col-span-2">
              <RuriText>
                Holographic design tokens injected successfully. APCA contrast ratios evaluated at AAA pass standard on dark mode themes.
              </RuriText>
            </RuriBentoItem>
          </RuriBento>
        </main>
      </body>
    </html>
  )
}

app.get('/', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderPage(false))
})

app.post('/toggle-nav', (c) => {
  const isOpened = getCookie(c, 'nav-open') === 'true'
  setCookie(c, 'nav-open', isOpened ? 'false' : 'true')
  return c.html(renderPage(!isOpened))
})

export default app

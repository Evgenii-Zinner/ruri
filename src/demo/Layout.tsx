import type { Child } from 'hono/jsx'
import {
  Text,
  ThemeToggle,
  ThemeScript,
  MotionToggle,
  Nav,
  Hero,
  Bento,
  BentoItem,
  Panel
} from '../index'

export interface LayoutProps {
  children?: Child
  isNavOpen: boolean
  title?: string
  description?: string
  pageTitle?: string
}

export function Layout({ children, isNavOpen, title = "Tactical Grid Interface", description = "A zero-overhead cybernetic layout engine built for high-performance server-first applications.", pageTitle = "Ruri UI Demo" }: LayoutProps) {
  const links = [
    { href: '/', label: 'Typography' },
    { href: '/panels', label: 'Panels' },
    { href: '/graphs', label: 'Graphs' },
    { href: '/buttons', label: 'Buttons' },
    { href: '/forms', label: 'Forms' },
    { href: '/feedback', label: 'Feedback' },
    { href: '/data', label: 'Data' },
    { href: '/overlays', label: 'Overlays' }
  ]

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageTitle}</title>
        <ThemeScript />
        <script type="module" src="/src/client/main.ts"></script>
        <script src="https://unpkg.com/htmx.org@1.9.10"></script>
      </head>
      <body class={`${isNavOpen ? 'nav-open' : ''}`.trim()}>
        <Nav
          brand={<Text as="span" class="font-light tracking-widest text-sm font-sans uppercase text-ruriPrimary">🌌 Ruri.sys</Text>}
          links={links}
        >
          <ThemeToggle class="ml-4" />
          <MotionToggle class="ml-2" />
        </Nav>

        <Hero
          title={title}
          description={description}
        >
        </Hero>

        <main class="max-w-7xl mx-auto px-6 mt-12 pb-16">
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">Diagnostic Bento Grid</Text>
          <Bento class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BentoItem title="Core Processor Status" class="md:col-span-2">
              <Text class="mb-4">
                Primary node telemetry running at nominal parameters. All thread schedulers verified.
              </Text>
              <Panel title="Telemetry Stream" class="bg-black/25">
                <Text class="font-mono text-xs opacity-75">CPU LOAD: 14.2% | MEM: 4.8GB / 16.0GB</Text>
              </Panel>
            </BentoItem>

            <BentoItem title="Memory Matrix">
              <Text class="mb-4">
                Virtual vectors mapped and ready for alignment logic.
              </Text>
              <button class="w-full text-xs ruri-button border border-ruriPrimary/30 p-2 text-ruriPrimary/80 hover:bg-ruriPrimary/10 transition-colors uppercase font-mono tracking-widest">Purge Cache</button>
            </BentoItem>

            <BentoItem title="Log Terminal">
              <Text class="text-sm font-mono">
                [03:42:18] SYS: Init phase 1 complete.
                <br />
                [03:50:34] NET: Handshake successful.
              </Text>
            </BentoItem>

            <BentoItem title="Active Systems" class="md:col-span-2">
              <Text>
                Holographic design tokens injected successfully. APCA contrast ratios evaluated at AAA pass standard on dark mode themes.
              </Text>
            </BentoItem>
          </Bento>

          <div class="mt-16 space-y-16">
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}

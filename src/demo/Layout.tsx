import type { Child } from 'hono/jsx'
import { Text, ThemeToggle, ThemeScript, Nav, Footer, Avatar, HexSprite } from '../index'

export interface LayoutProps {
  children?: Child
  isNavOpen: boolean
  title?: string
  description?: string
  pageTitle?: string
  currentPath?: string
}

export function Layout({
  children,
  isNavOpen,
  pageTitle = 'Ruri UI Demo',
  currentPath = '/'
}: LayoutProps) {
  const links = [
    { href: '/', label: 'Typography' },
    { href: '/panels', label: 'Panels' },
    { href: '/graphs', label: 'Graphs' },
    { href: '/buttons', label: 'Buttons' },
    { href: '/forms', label: 'Forms' },
    { href: '/feedback', label: 'Feedback' },
    { href: '/data', label: 'Data' },
    { href: '/overlays', label: 'Overlays' },
    { href: '/spinners', label: 'Spinners' }
  ]

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageTitle}</title>
        <link rel="preconnect" href="https://unpkg.com" />
        <ThemeScript />
        {/* 100% UnoCSS preflights and ruriMiddleware handle all styling */}
        <script type="module" src="/src/client/main.ts"></script>
        <script src="https://unpkg.com/htmx.org@1.9.10" defer></script>
      </head>
      <body hx-boost="true" class={`${isNavOpen ? 'nav-open' : ''}`.trim()}>
        <HexSprite />
        <Nav
          brand={
            <a href="/" class="flex items-center gap-2 no-underline">
              <Text
                as="span"
                class="font-light tracking-widest text-sm font-sans uppercase text-ruriPrimary"
              >
                🌌 Ruri.sys
              </Text>
            </a>
          }
          links={links}
          currentPath={currentPath}
          actions={
            <div class="flex items-center gap-3">
              <ThemeToggle />
              <Avatar
                size="sm"
                fallback="R"
                alt="User Avatar"
                class="cursor-pointer hover:opacity-80 transition-opacity"
              />
            </div>
          }
        />

        <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-20">{children}</main>

        <Footer status="RURI.SYS // ONLINE">
          <span>© 2026 Ruri UI Framework</span>
          <span>Zero-Runtime JSX Component Library</span>
        </Footer>
      </body>
    </html>
  )
}

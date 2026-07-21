import type { Child } from 'hono/jsx'
import {
  Text,
  ThemeToggle,
  ThemeScript,
  MotionToggle,
  Nav
} from '../index'

export interface LayoutProps {
  children?: Child
  isNavOpen: boolean
  title?: string
  description?: string
  pageTitle?: string
  currentPath?: string
}

export function Layout({ children, isNavOpen, pageTitle = "Ruri UI Demo", currentPath = "/" }: LayoutProps) {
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
        <link rel="stylesheet" href="/src/client/ruri.css" />
        <script type="module" src="/src/client/main.ts"></script>
        <script src="https://unpkg.com/htmx.org@1.9.10"></script>
      </head>
      <body hx-boost="true" class={`${isNavOpen ? 'nav-open' : ''}`.trim()}>
        <Nav
          brand={<Text as="span" class="font-light tracking-widest text-sm font-sans uppercase text-ruriPrimary">🌌 Ruri.sys</Text>}
          links={links}
          currentPath={currentPath}
          actions={
            <>
              <ThemeToggle class="ml-4" />
              <MotionToggle class="ml-2" />
            </>
          }
        >
        </Nav>

        <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  )
}


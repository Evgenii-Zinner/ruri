import type { Child } from 'hono/jsx'
import { Button } from '../actions/Button'

export interface HeaderProps {
  logo?: Child
  brandName: string
  navItems: Array<{ label: string; href: string; active?: boolean }>
  sticky?: boolean
  glassmorphism?: boolean
  actions?: Child
  class?: string
}

export function Header({
  logo,
  brandName,
  navItems = [],
  sticky = true,
  glassmorphism = true,
  actions,
  class: className = ''
}: HeaderProps) {
  const containerClasses = [
    'ruri-header w-full border-b border-ruriPrimary/20',
    sticky ? 'sticky top-0 z-50' : '',
    glassmorphism ? 'bg-ruriVoidBg/90 backdrop-blur-md' : 'bg-ruriVoidBg',
    'max-w-[var(--ruri-container-lg)] mx-auto',
    className
  ]
    .filter(Boolean)
    .join(' ')

  const scriptContent = `
    if (!window._ruriHeaderEventsBound) {
      window._ruriHeaderEventsBound = true;
      document.addEventListener('click', (e) => {
        const toggle = e.target.closest('.ruri-header-toggle');
        if (toggle) {
          e.preventDefault();
          const isOpen = document.body.classList.toggle('nav-open');
          toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          document.cookie = 'nav-open=' + isOpen + '; path=/; max-age=86400';
          return;
        }

        if (e.target.closest('.ruri-header-mobile-nav a')) {
          document.body.classList.remove('nav-open');
          document.cookie = 'nav-open=false; path=/; max-age=86400';
        }
      });
    }
  `

  return (
    <header class={containerClasses}>
      <div class="flex items-center justify-between w-full mx-auto px-4 sm:px-6 py-2.5 gap-4">
        {/* Brand & Logo */}
        <div class="flex items-center gap-2 flex-shrink-0">
          {logo && <div class="ruri-header-logo">{logo}</div>}
          <span class="font-bold tracking-widest text-sm font-sans uppercase text-ruriText">
            {brandName}
          </span>
        </div>

        {/* Desktop Nav */}
        <div class="hidden md:flex flex-1 items-center justify-center gap-6">
          {navItems.map((item) => {
            const isActive = item.active
            return (
              <a
                href={item.href}
                class={`font-mono text-xs tracking-widest uppercase transition-all hover:text-ruriPrimary ${
                  isActive
                    ? 'text-ruriPrimary font-bold border-b-2 border-ruriPrimary pb-0.5 ruri-glow-text'
                    : 'text-ruriText/70 hover:opacity-100'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </div>

        {/* Actions & Hamburger */}
        <div class="flex items-center gap-3 flex-shrink-0 ml-auto md:ml-0">
          {actions}
          <Button
            shape="icon"
            class="ruri-header-toggle md:hidden border border-ruriPrimary/30"
            aria-label="Toggle navigation menu"
          >
            <svg
              class="ruri-header-icon-hamburger w-4 h-4 block"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
            <svg
              class="ruri-header-icon-close w-4 h-4 hidden"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div class="ruri-header-mobile-nav hidden fixed inset-x-0 top-[56px] bottom-0 bg-ruriVoidBg z-40 p-4 border-t border-ruriPrimary/20 overflow-y-auto">
        <div class="flex flex-col gap-6 pt-4">
          {navItems.map((item) => {
            const isActive = item.active
            return (
              <a
                href={item.href}
                class={`font-mono text-lg uppercase transition-all hover:text-ruriPrimary ${
                  isActive ? 'text-ruriPrimary font-bold ruri-glow-text' : 'text-ruriText'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        body.nav-open .ruri-header-mobile-nav {
          display: block;
        }
        body.nav-open .ruri-header-toggle .ruri-header-icon-hamburger {
          display: none !important;
        }
        body.nav-open .ruri-header-toggle .ruri-header-icon-close {
          display: block !important;
        }
      `
        }}
      />
      <script dangerouslySetInnerHTML={{ __html: scriptContent }} />
    </header>
  )
}

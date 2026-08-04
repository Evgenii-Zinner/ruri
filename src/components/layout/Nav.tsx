import type { Child, JSX } from 'hono/jsx'
import { Button } from '../actions/Button'

export interface NavLink {
  href: string
  label: string
}

export interface NavProps extends JSX.HTMLAttributes {
  brand?: Child
  links?: NavLink[]
  actions?: Child
  children?: Child
  class?: string
  currentPath?: string
  ariaLabel?: string
}

export function Nav({
  brand,
  links = [],
  actions,
  children,
  class: className = '',
  currentPath = '',
  ariaLabel,
  ...props
}: NavProps) {
  const scriptContent = `
    if (!window._ruriNavEventsBound) {
      window._ruriNavEventsBound = true;
      document.addEventListener('click', function(e) {
        var toggle = e.target.closest('.ruri-nav-toggle');
        if (toggle) {
          e.preventDefault();
          var isOpen = document.body.classList.toggle('nav-open');
          toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          return;
        }
        var drawerLink = e.target.closest('.ruri-nav-mobile-drawer a');
        if (drawerLink) {
          document.body.classList.remove('nav-open');
        }
      });
    }
  `

  return (
    <nav
      class={`ruri-nav sticky top-0 z-50 w-full border-b border-[var(--ruri-primary)]/20 bg-[color-mix(in_srgb,var(--ruri-bg-void)_85%,transparent)] px-4 sm:px-6 py-2.5 ${className}`.trim()}
      {...props}
    >
      <div class="flex items-center justify-between w-full max-w-7xl mx-auto gap-4">
        {/* Brand Logo */}
        <div class="ruri-nav-brand flex-shrink-0">{brand}</div>

        {/* Navigation Links (Desktop) */}
        <div class="ruri-nav-links flex-1 hidden md:flex items-center justify-center gap-6">
          {links.map((link) => {
            const isActive = currentPath === link.href
            return (
              <a
                href={link.href}
                class={`font-mono text-xs tracking-widest uppercase transition-all hover:text-[var(--ruri-primary)] ${
                  isActive
                    ? 'text-[var(--ruri-primary)] font-bold border-b-2 border-[var(--ruri-primary)] pb-0.5 ruri-glow-text'
                    : 'text-[var(--ruri-text-main)]/70 hover:opacity-100'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </a>
            )
          })}
          {children}
        </div>

        {/* Right Actions: Theme Switcher & Avatar */}
        <div class="flex items-center gap-3 flex-shrink-0 ml-auto md:ml-0">
          {actions}
          <Button
            shape="icon"
            class="ruri-nav-toggle md:hidden border border-[var(--ruri-primary)]/30"
            aria-label={ariaLabel || 'Toggle navigation menu'}
          >
            <svg
              class="ruri-nav-icon-hamburger w-4 h-4 block"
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
              class="ruri-nav-icon-close w-4 h-4 hidden"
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
      <div class="ruri-nav-mobile-drawer hidden absolute inset-x-0 top-[100%] h-[calc(100vh-100%)] bg-[var(--ruri-bg-void)]/95 backdrop-blur-xl z-40 p-6 border-t border-[var(--ruri-primary)]/20 overflow-y-auto">
        <div class="flex flex-col items-center justify-start gap-8 pt-12 pb-20">
          {links.map((link) => {
            const isActive = currentPath === link.href
            return (
              <a
                href={link.href}
                class={`font-mono text-xl tracking-widest uppercase no-underline transition-all duration-300 hover:text-[var(--ruri-primary)] hover:scale-105 ${
                  isActive
                    ? 'text-[var(--ruri-primary)] font-bold ruri-glow-text scale-105'
                    : 'text-[var(--ruri-text-main)]/70 hover:opacity-100'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </a>
            )
          })}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        body.nav-open .ruri-nav-mobile-drawer {
          display: block;
        }
        body.nav-open .ruri-nav-toggle .ruri-nav-icon-hamburger {
          display: none !important;
        }
        body.nav-open .ruri-nav-toggle .ruri-nav-icon-close {
          display: block !important;
        }
      `
        }}
      />
      <script dangerouslySetInnerHTML={{ __html: scriptContent }} />
    </nav>
  )
}

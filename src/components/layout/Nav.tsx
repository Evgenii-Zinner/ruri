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
}

export function Nav({
  brand,
  links = [],
  actions,
  children,
  class: className = '',
  currentPath = '',
  ...props
}: NavProps) {
  const scriptContent = `
    if (!window._ruriNavEventsBound) {
      window._ruriNavEventsBound = true;
      document.addEventListener('click', (e) => {
        const toggle = e.target.closest('.ruri-nav-toggle');
        if (toggle) {
          e.preventDefault();
          const isOpen = document.body.classList.toggle('nav-open');
          toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          document.cookie = 'nav-open=' + isOpen + '; path=/; max-age=86400';
          return;
        }

        if (e.target.closest('.ruri-nav-mobile-drawer a')) {
          document.body.classList.remove('nav-open');
          document.cookie = 'nav-open=false; path=/; max-age=86400';
        }
      });
    }
  `;

  return (
    <nav
      class={`ruri-nav sticky top-0 z-50 w-full border-b border-[var(--ruri-primary)]/20 bg-[var(--ruri-bg-void)]/90 backdrop-blur-md px-4 sm:px-6 py-2.5 ${className}`.trim()}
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
                    : 'text-[var(--ruri-text)]/70 hover:opacity-100'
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
            aria-label="Toggle navigation menu"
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

      {/* Mobile Drawer (Shared Behavior with Header) */}
      <div class="ruri-nav-mobile-drawer hidden fixed inset-x-0 top-[56px] bottom-0 bg-[var(--ruri-bg-void)] z-40 p-4 border-t border-[var(--ruri-primary)]/20 overflow-y-auto">
         <div class="flex flex-col gap-6 pt-4">
          {links.map((link) => {
              const isActive = currentPath === link.href
              return (
                <a
                  href={link.href}
                  class={`font-mono text-lg uppercase transition-all hover:text-[var(--ruri-primary)] ${
                    isActive
                      ? 'text-[var(--ruri-primary)] font-bold ruri-glow-text'
                      : 'text-[var(--ruri-text)]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </a>
              )
            })}
         </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        body.nav-open .ruri-nav-mobile-drawer {
          display: block;
        }
        body.nav-open .ruri-nav-toggle .ruri-nav-icon-hamburger {
          display: none !important;
        }
        body.nav-open .ruri-nav-toggle .ruri-nav-icon-close {
          display: block !important;
        }
      ` }} />
      <script dangerouslySetInnerHTML={{ __html: scriptContent }} />
    </nav>
  )
}

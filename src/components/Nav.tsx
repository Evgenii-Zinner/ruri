import type { Child } from 'hono/jsx'
import { Button } from './Button'

export interface NavLink {
  href: string
  label: string
}

export interface NavProps {
  brand?: Child
  links?: NavLink[]
  actions?: Child
  children?: Child
  class?: string
  currentPath?: string
  [key: string]: any
}

export function Nav({ brand, links = [], actions, children, class: className = '', currentPath = '', ...props }: NavProps) {
  return (
    <nav class={`ruri-nav ${className}`.trim()} {...props}>
      <div class="flex justify-between items-center w-full max-w-7xl mx-auto">
        <div class="ruri-nav-brand flex-1">
          {brand}
        </div>
        {actions && (
          <div class="flex items-center gap-2 mr-2">
            {actions}
          </div>
        )}
        <Button
          shape="icon"
          class="ruri-nav-toggle !w-10 !h-10 border border-white/20"
          hx-post="/toggle-nav"
          hx-target="body"
          hx-swap="outerHTML"
          aria-label="Toggle navigation menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </Button>
        <div class="ruri-nav-links">
          {links.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <a
                href={link.href}
                class={`font-mono text-sm tracking-wider uppercase hover:underline ${isActive ? 'ruri-nav-link-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </a>
            )
          })}
          {children}
        </div>
      </div>
    </nav>
  )
}

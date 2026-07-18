import type { Child } from 'hono/jsx'

export interface RuriNavLink {
  href: string
  label: string
}

export interface RuriNavProps {
  brand?: Child
  links?: RuriNavLink[]
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriNav({ brand, links = [], children, class: className = '', ...props }: RuriNavProps) {
  return (
    <nav class={`ruri-nav ${className}`.trim()} {...props}>
      <div class="flex justify-between items-center w-full max-w-7xl mx-auto">
        <div class="ruri-nav-brand">
          {brand}
        </div>
        <button
          class="ruri-nav-toggle ruri-button px-3 py-1 text-sm border border-white/20"
          hx-post="/toggle-nav"
          hx-target="body"
          hx-swap="outerHTML"
          aria-label="Toggle navigation menu"
        >
          <span>☰</span>
        </button>
        <div class="ruri-nav-links">
          {links.map((link) => (
            <a href={link.href} class="font-mono text-sm tracking-wider uppercase hover:underline">
              {link.label}
            </a>
          ))}
          {children}
        </div>
      </div>
    </nav>
  )
}

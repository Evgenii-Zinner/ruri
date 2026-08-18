import type { Child } from 'hono/jsx'

export interface FooterProps {
  brandName?: string
  logo?: Child
  links?: Array<{ label: string; href: string }>
  copyright?: string
  poweredBy?: boolean
  status?: string
  children?: Child
  class?: string
  [key: string]: any
}

export function Footer({
  brandName,
  logo,
  links = [],
  copyright,
  poweredBy = false,
  status,
  children,
  class: className = '',
  ...props
}: FooterProps) {
  const currentYear = new Date().getFullYear()
  const displayCopyright =
    copyright || `© ${currentYear} ${brandName || 'System'}. All rights reserved.`

  return (
    <footer
      class={`w-full border-t border-[var(--ruri-primary)]/30 bg-transparent relative z-40 px-4 sm:px-6 py-8 flex flex-col gap-8 font-mono text-xs text-[var(--ruri-text-main)]/60 ${className}`.trim()}
      {...props}
    >
      <div class="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between gap-8">
        {/* Brand Section */}
        <div class="flex flex-col gap-4">
          <div class="flex items-center gap-3">
            {logo && <div class="ruri-footer-logo">{logo}</div>}
            {brandName && !logo && (
              <span class="font-bold tracking-widest text-sm font-sans uppercase text-[var(--ruri-text-main)]">
                {brandName}
              </span>
            )}
          </div>

          {(status || poweredBy) && (
            <div class="flex items-center gap-4 mt-2">
              {/* Animated status indicator */}
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_oklch(var(--ruri-success-lch)/0.8)] animate-pulse"></div>
                <span class="tracking-widest uppercase text-[var(--ruri-primary)] font-bold">
                  {status || 'CORE.OK'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Links Grid */}
        {links && links.length > 0 && (
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-12">
            {links.map((link) => (
              <a
                href={link.href}
                class="hover:text-[var(--ruri-primary)] transition-colors uppercase tracking-widest text-[10px]"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>

      <div class="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[var(--ruri-primary)]/10">
        <div class="flex items-center gap-6">
          <span>{displayCopyright}</span>
          {children}
        </div>

        {poweredBy && (
          <div class="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
            <span class="text-[10px] uppercase tracking-widest">Powered by</span>
            <span class="font-bold text-[var(--ruri-primary)]">RURI</span>
          </div>
        )}
      </div>

      {/* Decorative tech lines */}
      <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--ruri-primary)]/50 to-transparent"></div>
      <div class="absolute -top-1 left-4 w-12 h-[3px] bg-[var(--ruri-primary)]/80 skew-x-[45deg]"></div>
    </footer>
  )
}

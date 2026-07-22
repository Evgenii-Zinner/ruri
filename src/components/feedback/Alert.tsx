import type { Child, JSX } from 'hono/jsx'
import { getVariantClasses, type ThemeVariant } from '../core/theme'

export interface AlertProps extends JSX.HTMLAttributes {
  title?: string
  children?: Child
  variant?: ThemeVariant | 'default' | 'danger' | 'warning' | 'info'
  class?: string
}

export function Alert({
  title,
  children,
  variant = 'default',
  class: className = '',
  ...props
}: AlertProps) {
  const vStyles = getVariantClasses(variant)
  const colorHex = vStyles.hex

  // Create SVG data URI for stripes based on color
  const stripeBg = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M-10,10 l20,-20 M0,40 l40,-40 M30,50 l20,-20' stroke='${encodeURIComponent(vStyles.stripeColor)}' stroke-width='10'/%3E%3C/svg%3E")`

  return (
    <div
      class={`relative flex flex-col p-4 border-y border-r border-l-4 rounded-sm overflow-hidden bg-ruriSurface ${className}`.trim()}
      style={{ borderColor: colorHex }}
      {...props}
    >
      {/* Background layer for the hazard stripes & status surface tint */}
      <div
        class="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundColor: vStyles.bgStyle,
          backgroundImage: stripeBg,
          backgroundSize: '40px 40px'
        }}
      />

      <div class="relative z-10 flex flex-col gap-2">
        {title && (
          <div
            class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest font-bold"
            style={{
              color: colorHex,
              textShadow: 'var(--ruri-glow-text-shadow)'
            }}
          >
            {/* Flat-Top Hexagon Icon */}
            <svg
              width="10"
              height="9"
              viewBox="0 0 10 9"
              class="shrink-0 overflow-visible"
              style={{ color: colorHex }}
            >
              <polygon
                points="2.5,0.5 7.5,0.5 9.5,4.5 7.5,8.5 2.5,8.5 0.5,4.5"
                fill="currentColor"
              />
            </svg>
            <span>{title}</span>
          </div>
        )}
        <div class="font-sans text-sm text-ruriOnSurface leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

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

  // Use CSS repeating-linear-gradient so CSS variables work natively
  const stripeBg = `repeating-linear-gradient(
    -45deg,
    transparent,
    transparent 10px,
    ${vStyles.stripeColor} 10px,
    ${vStyles.stripeColor} 20px
  )`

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
          backgroundImage: stripeBg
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
              height="8.66"
              viewBox="0 0 1000 866"
              class="shrink-0 overflow-visible"
              style={{ color: colorHex }}
            >
              <use href="#ruri-hex-symbol" fill="currentColor" />
            </svg>
            <span>{title}</span>
          </div>
        )}
        <div 
          class="font-sans text-sm leading-relaxed"
          style={{ color: colorHex }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

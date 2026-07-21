import type { Child } from 'hono/jsx'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface AlertProps {
  title?: string
  children?: Child
  variant?: ThemeVariant | 'default' | 'danger' | 'warning' | 'info'
  class?: string
  [key: string]: any
}

export function Alert({
  title,
  children,
  variant = 'default',
  class: className = '',
  ...props
}: AlertProps) {
  const { baseColorClass, bgClass, stripeColor } = getVariantClasses(variant)

  // Create SVG data URI for stripes based on color
  const stripeBg = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M-10,10 l20,-20 M0,40 l40,-40 M30,50 l20,-20' stroke='${encodeURIComponent(stripeColor)}' stroke-width='10'/%3E%3C/svg%3E")`

  return (
    <div
      class={`relative flex flex-col p-4 border border-l-4 rounded-sm shadow-[0_0_15px_rgba(0,0,0,0.5)] overflow-hidden ${baseColorClass} ${className}`.trim()}
      {...props}
    >
      {/* Background layer for the hazard stripes */}
      <div
        class={`absolute inset-0 z-0 opacity-50 ${bgClass}`}
        style={`background-image: ${stripeBg}; background-size: 40px 40px;`}
      ></div>

      <div class="relative z-10 flex flex-col gap-2">
        {title && (
          <div class="flex items-center gap-2 font-mono text-sm uppercase tracking-widest font-bold drop-shadow-[0_0_4px_currentColor]">
            <span class="inline-block w-2 h-2 bg-current shadow-[0_0_8px_currentColor]"></span>
            {title}
          </div>
        )}
        <div class="font-sans text-sm text-ruriText/90 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  )
}

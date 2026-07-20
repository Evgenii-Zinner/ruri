import type { Child } from 'hono/jsx'

export interface RuriAlertProps {
  title?: string
  children?: Child
  variant?: 'danger' | 'warning' | 'info' | 'default'
  class?: string
  [key: string]: any
}

export function RuriAlert({
  title,
  children,
  variant = 'default',
  class: className = '',
  ...props
}: RuriAlertProps) {
  let baseColorClass = 'text-ruriPrimary border-ruriPrimary'
  let bgClass = 'bg-ruriPrimary/10'
  let stripeColor = 'rgba(var(--ruri-primary-rgb), 0.15)'

  if (variant === 'danger') {
    baseColorClass = 'text-[#f43f5e] border-[#f43f5e]'
    bgClass = 'bg-[#f43f5e]/10'
    stripeColor = 'rgba(244, 63, 94, 0.15)'
  } else if (variant === 'warning') {
    baseColorClass = 'text-[#f59e0b] border-[#f59e0b]'
    bgClass = 'bg-[#f59e0b]/10'
    stripeColor = 'rgba(245, 158, 11, 0.15)'
  } else if (variant === 'info') {
    baseColorClass = 'text-[#00c3ff] border-[#00c3ff]' // using a generic cyan for info
    bgClass = 'bg-[#00c3ff]/10'
    stripeColor = 'rgba(0, 195, 255, 0.15)'
  }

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

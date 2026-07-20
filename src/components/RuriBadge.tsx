import type { Child } from 'hono/jsx'

export interface RuriBadgeProps {
  children?: Child
  class?: string
  variant?: 'success' | 'warning' | 'danger' | 'neutral' | 'default'
  [key: string]: any
}

export function RuriBadge({
  children,
  class: className = '',
  variant = 'default',
  ...props
}: RuriBadgeProps) {
  // Map variants to specific text/glow colors
  let colorClass = 'text-ruriPrimary border-ruriPrimary/30 bg-ruriPrimary/10' // default

  if (variant === 'success') {
    colorClass = 'text-[#10b981] border-[#10b981]/30 bg-[#10b981]/10'
  } else if (variant === 'warning') {
    colorClass = 'text-[#f59e0b] border-[#f59e0b]/30 bg-[#f59e0b]/10'
  } else if (variant === 'danger') {
    colorClass = 'text-[#f43f5e] border-[#f43f5e]/30 bg-[#f43f5e]/10'
  } else if (variant === 'neutral') {
    colorClass = 'text-ruriText/70 border-ruriText/20 bg-ruriText/5'
  }

  const badgeClass = `inline-flex items-center font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 rounded-sm shadow-[0_0_8px_currentColor] backdrop-blur-sm ${colorClass} ${className}`.trim()

  return (
    <span class={badgeClass} {...props}>
      <span class="opacity-50 mr-1.5">[</span>
      <span class="drop-shadow-[0_0_2px_currentColor]">{children}</span>
      <span class="opacity-50 ml-1.5">]</span>
    </span>
  )
}

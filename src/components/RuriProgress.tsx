export interface RuriProgressProps {
  value: number
  max?: number
  variant?: 'success' | 'warning' | 'danger' | 'default'
  class?: string
  segments?: number
  [key: string]: any
}

export function RuriProgress({
  value,
  max = 100,
  variant = 'default',
  class: className = '',
  segments = 10,
  ...props
}: RuriProgressProps) {
  let colorClass = 'bg-ruriPrimary shadow-[0_0_8px_rgba(var(--ruri-primary-rgb),0.8)]'
  let dimColorClass = 'bg-ruriPrimary/20'

  if (variant === 'success') {
    colorClass = 'bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.8)]'
    dimColorClass = 'bg-[#10b981]/20'
  } else if (variant === 'warning') {
    colorClass = 'bg-[#f59e0b] shadow-[0_0_8px_rgba(245,158,11,0.8)]'
    dimColorClass = 'bg-[#f59e0b]/20'
  } else if (variant === 'danger') {
    colorClass = 'bg-[#f43f5e] shadow-[0_0_8px_rgba(244,63,94,0.8)]'
    dimColorClass = 'bg-[#f43f5e]/20'
  }

  const normalizedValue = Math.max(0, Math.min(value, max))
  const percentage = (normalizedValue / max) * 100
  const activeSegments = Math.round((percentage / 100) * segments)

  // Generating segments
  const segmentElements = []
  for (let i = 0; i < segments; i++) {
    const isActive = i < activeSegments
    segmentElements.push(
      <div
        class={`flex-1 h-full mx-[1px] transition-all duration-300 ${isActive ? colorClass : dimColorClass}`}
      />
    )
  }

  return (
    <div class={`flex flex-col gap-1.5 ${className}`.trim()} {...props}>
      <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ruriText/70">
        <span>CHG_LVL</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div class="flex items-center h-2 w-full p-[1px] border border-white/10 bg-black/50">
        {segmentElements}
      </div>
    </div>
  )
}

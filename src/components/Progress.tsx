export interface ProgressProps {
  value: number
  max?: number
  variant?: 'success' | 'warning' | 'danger' | 'default'
  label?: string
  class?: string
  segments?: number
  [key: string]: any
}

export function Progress({
  value,
  max = 100,
  variant = 'default',
  label,
  class: className = '',
  segments = 25,
  ...props
}: ProgressProps) {
  let colorClass = 'text-ruriPrimary'
  let dropShadow = 'drop-shadow(0 0 6px rgba(var(--ruri-primary-rgb),0.8))'

  if (variant === 'success') {
    colorClass = 'text-[#10b981]'
    dropShadow = 'drop-shadow(0 0 6px rgba(16,185,129,0.8))'
  } else if (variant === 'warning') {
    colorClass = 'text-[#f59e0b]'
    dropShadow = 'drop-shadow(0 0 6px rgba(245,158,11,0.8))'
  } else if (variant === 'danger') {
    colorClass = 'text-[#f43f5e]'
    dropShadow = 'drop-shadow(0 0 6px rgba(244,63,94,0.8))'
  }

  const normalizedValue = Math.max(0, Math.min(value, max))
  const percentage = (normalizedValue / max) * 100

  // Calculate stepped percentage to create jumping progress
  const stepSize = segments > 0 ? 100 / segments : 1
  const steppedPercentage = Math.round(percentage / stepSize) * stepSize

  // The stretched flat-top hex shape
  const stretchedHexClip = 'polygon(6px 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 6px 100%, 0 50%)'
  // The regular flat-top hex shape for the pulsing head
  const normalHexClip = 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)'

  return (
    <div class={`flex flex-col gap-2 ${className}`.trim()} {...props}>
      {(label !== undefined || true) && (
        <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ruriText/70">
          <span>{label || 'CHG_LVL'}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}

      {/* Sci-Fi Stretched Hex Progress Bar */}
      <div class={`relative w-full h-[10px] ${colorClass}`}>
        {/* Track & Fill Wrapper (Clipped to stretched hex) */}
        <div class="absolute inset-0" style={{ clipPath: stretchedHexClip }}>
          {/* Dim Track Background */}
          <div class="absolute inset-0 bg-current opacity-15" />

          {/* Active Stepped Fill */}
          <div
            class="absolute left-0 top-0 bottom-0 bg-current transition-all duration-300 ease-out"
            style={{ width: `${steppedPercentage}%`, filter: dropShadow }}
          />
        </div>

        {/* Loading Head Wrapper (handles positioning without animation conflict) */}
        <div
          class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300 ease-out z-10"
          style={{
            left: `${steppedPercentage}%`,
            width: '16px',
            height: '10px'
          }}
        >
          {/* Solid hex tip */}
          <div
            class="w-full h-full bg-current"
            style={{
              clipPath: stretchedHexClip,
              filter: dropShadow
            }}
          />
        </div>
      </div>
    </div>
  )
}

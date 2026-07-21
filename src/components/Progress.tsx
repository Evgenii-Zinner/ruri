import { getVariantClasses, type ThemeVariant } from './theme'
import { stretchedHexClip } from './constants'

export interface ProgressProps {
  value: number
  max?: number
  variant?: ThemeVariant | 'success' | 'warning' | 'danger' | 'default'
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
  const { textClass: colorClass, dropShadow } = getVariantClasses(variant)

  const normalizedValue = Math.max(0, Math.min(value, max))
  const percentage = (normalizedValue / max) * 100

  // Calculate stepped percentage to create jumping progress
  const stepSize = segments > 0 ? 100 / segments : 1
  const steppedPercentage = Math.round(percentage / stepSize) * stepSize

  return (
    <div class={`flex flex-col gap-2 ${className}`.trim()} {...props}>
      <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ruriText/70">
        <span>{label || 'CHG_LVL'}</span>
        <span>{Math.round(percentage)}%</span>
      </div>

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

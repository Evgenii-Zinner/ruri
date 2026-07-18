import type { Child } from 'hono/jsx'
import { RuriPanel } from './RuriPanel'

export interface RuriMetricCardProps {
  label: Child
  value: Child
  unit?: string
  trend?: string
  trendType?: 'up' | 'down' | 'neutral'
  progress?: number // 0 to 100
  class?: string
  [key: string]: any
}

export function RuriMetricCard({
  label,
  value,
  unit = '',
  trend,
  trendType = 'neutral',
  progress,
  class: className = '',
  ...props
}: RuriMetricCardProps) {
  const isUp = trendType === 'up'
  const isDown = trendType === 'down'
  
  const trendColor = isUp 
    ? 'text-emerald-500' 
    : isDown 
      ? 'text-rose-500' 
      : 'opacity-50'

  return (
    <RuriPanel class={`ruri-metric-card ${className}`.trim()} {...props}>
      <div class="flex flex-col gap-2">
        {/* Header Label & Trend Status */}
        <div class="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest opacity-60">
          <span>{label}</span>
          {trend && (
            <span class={`flex items-center gap-1 font-semibold ${trendColor}`}>
              {isUp && '▲'}
              {isDown && '▼'}
              {trend}
            </span>
          )}
        </div>

        {/* Massive numeric value */}
        <div class="flex items-baseline gap-1 mt-1">
          <span class="text-3xl font-mono font-light tracking-wide text-ruriText">{value}</span>
          {unit && <span class="text-xs font-mono opacity-50 uppercase tracking-widest ml-1">{unit}</span>}
        </div>

        {/* Hardware-like Segmented Progress Bar */}
        {progress !== undefined && (
          <div class="mt-3">
            <div class="ruri-segmented-bar w-full h-[6px] overflow-hidden bg-current opacity-10 rounded-[1px] relative" aria-hidden="true">
              {/* background segment tracks */}
            </div>
            <div class="relative -mt-[6px] h-[6px] overflow-hidden" aria-hidden="true">
              <div 
                class="ruri-segmented-bar-fill h-full bg-current transition-all duration-500 ease-out" 
                style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }} 
              />
            </div>
          </div>
        )}
      </div>
    </RuriPanel>
  )
}

import type { Child } from 'hono/jsx'
import { Panel } from './Panel'

export interface MetricCardProps {
  label: Child
  value: Child
  unit?: string
  trend?: string
  trendType?: 'up' | 'down' | 'neutral'
  progress?: number // 0 to 100
  class?: string
  [key: string]: any
}

export function MetricCard({
  label,
  value,
  unit = '',
  trend,
  trendType = 'neutral',
  progress,
  class: className = '',
  ...props
}: MetricCardProps) {
  const isUp = trendType === 'up'
  const isDown = trendType === 'down'
  
  const trendColor = isUp 
    ? 'text-emerald-500' 
    : isDown 
      ? 'text-rose-500' 
      : 'opacity-50'

  return (
    <Panel class={`ruri-metric-card ${className}`.trim()} {...props}>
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

        {/* Hardware-like Hex Segmented Progress Bar */}
        {progress !== undefined && (() => {
          const clamped = Math.min(Math.max(progress, 0), 100)
          // 20 steps for the inline metric card
          const stepSize = 100 / 20 
          const steppedPercentage = Math.round(clamped / stepSize) * stepSize
          
          const stretchedHexClip = 'polygon(5px 0, calc(100% - 5px) 0, 100% 50%, calc(100% - 5px) 100%, 5px 100%, 0 50%)'
          const normalHexClip = 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)'
          
          return (
            <div class={`relative w-full h-[8px] mt-3 ${trendColor}`} aria-hidden="true">
              {/* Track & Fill Wrapper */}
              <div class="absolute inset-0" style={{ clipPath: stretchedHexClip }}>
                <div class="absolute inset-0 bg-current opacity-15" />
                <div 
                  class="absolute left-0 top-0 bottom-0 bg-current transition-all duration-300 ease-out"
                  style={{ width: `${steppedPercentage}%`, filter: 'drop-shadow(0 0 4px currentColor)' }}
                />
              </div>

              {/* Loading Head Wrapper */}
              <div 
                class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300 ease-out z-10"
                style={{ 
                  left: `${steppedPercentage}%`, 
                  width: '14px', 
                  height: '8px'
                }}
              >
                <div 
                  class="w-full h-full bg-current"
                  style={{
                    clipPath: stretchedHexClip,
                    filter: 'drop-shadow(0 0 4px currentColor)'
                  }}
                />
              </div>
            </div>
          )
        })()}
      </div>
    </Panel>
  )
}

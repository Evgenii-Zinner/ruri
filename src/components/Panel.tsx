import type { Child } from 'hono/jsx'
import { Corners } from './Corners'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface PanelProps {
  children?: Child
  shape?: 'rectangle' | 'corners'
  variant?: ThemeVariant
  class?: string
  title?: Child
  status?: string
  headerRight?: Child
  footer?: Child
  noPadding?: boolean
  glow?: boolean
  [key: string]: any
}

export function Panel({
  children,
  shape = 'rectangle',
  variant = 'default',
  class: className = '',
  title,
  status,
  headerRight,
  footer,
  noPadding = false,
  glow = false,
  ...props
}: PanelProps) {
  const vStyles = getVariantClasses(variant)
  const isCorners = shape === 'corners'
  const isRectangle = shape === 'rectangle'

  const glowClass = glow ? 'shadow-[0_0_20px_rgba(var(--ruri-primary-rgb),0.25)]' : ''

  return (
    <div
      class={`ruri-panel-wrapper relative group flex flex-col w-full ${vStyles.textClass} ${glowClass} ${className}`.trim()}
      {...props}
    >
      {/* Corner accents for standard rectangular panels */}
      {isRectangle && <Corners variant="panel" />}

      {/* Outer corner guide brackets for corners shape */}
      {isCorners && (
        <div class="ruri-frame-border absolute inset-0 pointer-events-none z-2" aria-hidden="true">
          <span class="absolute inset-0 border border-current opacity-20 group-hover:opacity-50 transition-opacity" />
          <span class="absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
          <span class="absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
          <span class="absolute bottom-[-1px] left-[-1px] w-[10px] h-[10px] border-b border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
          <span class="absolute bottom-[-1px] right-[-1px] w-[10px] h-[10px] border-b border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
        </div>
      )}

      {/* Main Panel Background Layer */}
      <div class="ruri-panel-bg overflow-hidden flex flex-col h-full w-full">
        {/* HUD Header Bar */}
        {(title || status || headerRight) && (
          <div class="px-6 pt-5 pb-2 flex justify-between items-center z-1 relative border-b border-current/15">
            <div class="flex items-center gap-3">
              {title && (
                <div class="text-[11px] font-sans font-light uppercase tracking-widest text-current opacity-85 group-hover:opacity-100 transition-opacity duration-300">
                  {title}
                </div>
              )}
            </div>

            <div class="flex items-center gap-3">
              {status && (
                <span class="font-mono text-[10px] tracking-widest uppercase opacity-60">
                  {status}
                </span>
              )}
              {headerRight}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div class={`${noPadding ? 'p-0' : 'p-6'} flex-1 relative z-1 flex flex-col`.trim()}>
          {children}
        </div>

        {/* Optional Integrated HUD Footer */}
        {footer && (
          <div class="px-6 py-2 border-t border-current/15 text-xs font-mono opacity-70 flex justify-between items-center z-1 relative bg-current/5">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

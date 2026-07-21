import type { Child } from 'hono/jsx'
import { Corners } from './Corners'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface PanelProps {
  children?: Child
  shape?: 'rectangle' | 'sci-fi' | 'corners'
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
  const isSciFi = shape === 'sci-fi'
  const isCorners = shape === 'corners'
  const isRectangle = shape === 'rectangle'

  const clipClass = isSciFi ? 'ruri-clip-sci-fi' : ''
  const glowClass = glow ? 'shadow-[0_0_20px_rgba(var(--ruri-primary-rgb),0.25)]' : ''

  return (
    <div
      class={`ruri-panel-wrapper relative group flex flex-col w-full ${vStyles.textClass} ${glowClass} ${className}`.trim()}
      {...props}
    >
      {/* Corner accents for standard rectangular panels */}
      {isRectangle && <Corners variant="panel" />}

      {/* Frame / Shape Overlay lines & decals for sci-fi and corner shapes */}
      {(isSciFi || isCorners) && (
        <div class="ruri-frame-border absolute inset-0 pointer-events-none z-2" aria-hidden="true">
          {isSciFi && (
            <>
              {/* Outer Edge lines */}
              <span class="absolute top-0 left-[12px] right-[12px] h-[1px] bg-current opacity-40 group-hover:opacity-90 transition-opacity" />
              <span class="absolute right-0 top-[12px] bottom-[12px] w-[1px] bg-current opacity-40 group-hover:opacity-90 transition-opacity" />
              <span class="absolute bottom-0 left-[12px] right-[12px] h-[1px] bg-current opacity-40 group-hover:opacity-90 transition-opacity" />
              <span class="absolute left-0 top-[12px] bottom-[12px] w-[1px] bg-current opacity-40 group-hover:opacity-90 transition-opacity" />

              {/* 4 Diagonal cuts */}
              <svg class="absolute top-0 left-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
                <line x1="12" y1="0" x2="0" y2="12" stroke="currentColor" stroke-width="1.2" class="opacity-40 group-hover:opacity-90 transition-opacity" />
              </svg>
              <svg class="absolute top-0 right-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
                <line x1="0" y1="0" x2="12" y2="12" stroke="currentColor" stroke-width="1.2" class="opacity-40 group-hover:opacity-90 transition-opacity" />
              </svg>
              <svg class="absolute bottom-0 right-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
                <line x1="0" y1="12" x2="12" y2="0" stroke="currentColor" stroke-width="1.2" class="opacity-40 group-hover:opacity-90 transition-opacity" />
              </svg>
              <svg class="absolute bottom-0 left-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
                <line x1="0" y1="0" x2="12" y2="12" stroke="currentColor" stroke-width="1.2" class="opacity-40 group-hover:opacity-90 transition-opacity" />
              </svg>

              {/* Sci-Fi Decorative Decals & Accents */}
              <span class="absolute -top-[3px] left-[24px] w-[16px] h-[3px] bg-current opacity-60 group-hover:opacity-100 transition-opacity" />
              <span class="absolute -top-[3px] left-[44px] w-[6px] h-[3px] bg-current opacity-40 group-hover:opacity-85 transition-opacity" />
              <span class="absolute -bottom-[3px] right-[24px] w-[20px] h-[3px] bg-current opacity-70 group-hover:opacity-100 transition-opacity" />
              <span class="absolute -bottom-[3px] right-[48px] w-[8px] h-[3px] bg-current opacity-40 group-hover:opacity-85 transition-opacity" />

              {/* Corner Bracket Accents */}
              <span class="absolute top-[2px] left-[14px] w-[8px] h-[1px] bg-current opacity-80" />
              <span class="absolute top-[14px] left-[2px] w-[1px] h-[8px] bg-current opacity-80" />
              <span class="absolute top-[2px] right-[14px] w-[8px] h-[1px] bg-current opacity-80" />
              <span class="absolute top-[14px] right-[2px] w-[1px] h-[8px] bg-current opacity-80" />
            </>
          )}

          {isCorners && (
            <>
              <span class="absolute inset-0 border border-current opacity-20 group-hover:opacity-50 transition-opacity" />
              <span class="absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
              <span class="absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
              <span class="absolute bottom-[-1px] left-[-1px] w-[10px] h-[10px] border-b border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
              <span class="absolute bottom-[-1px] right-[-1px] w-[10px] h-[10px] border-b border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
            </>
          )}
        </div>
      )}

      {/* Main Panel Background Layer */}
      <div class={`ruri-panel-bg overflow-hidden flex flex-col h-full w-full ${clipClass}`.trim()}>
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
          <div class="px-6 py-2 border-t border-current/15 text-xs font-mono opacity-85 flex justify-between items-center z-1 relative bg-black/40 backdrop-blur-sm">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

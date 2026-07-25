import type { Child, JSX } from 'hono/jsx'
import { Corners } from '../core/Corners'
import { FrameBorder } from '../core/FrameBorder'
import { getVariantClasses, type ThemeVariant } from '../core/theme'

export interface PanelProps extends Omit<JSX.HTMLAttributes, 'title'> {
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
  const isRectangle = shape === 'rectangle'

  const clipClass = isSciFi ? 'ruri-clip-sci-fi' : ''
  const colorHex = vStyles.hex

  const glowStyle = glow ? { filter: vStyles.dropShadow } : {}
  const borderStyle = { borderColor: colorHex }

  return (
    <div
      class={`ruri-panel-wrapper relative group flex flex-col w-full transition-all duration-300 ${className}`.trim()}
      style={{ ...glowStyle, color: colorHex }}
      {...props}
    >
      {/* Corner accents for standard rectangular panels */}
      {isRectangle && <Corners variant="panel" color={colorHex} />}

      {/* Frame / Shape Overlay lines & decals bound directly to colorHex with interactive hover transition */}
      <FrameBorder shape={shape} colorHex={colorHex} />

      {/* Main Panel Background Layer with Subtle Color Tint */}
      <div
        class={`ruri-panel-bg overflow-hidden flex flex-col h-full w-full ${clipClass} ${vStyles.bgClass} group-hover:bg-ruriSurfaceVariant transition-colors duration-300`.trim()}
        style={borderStyle}
      >
        {/* HUD Header Bar - Material Surface Color Tokens */}
        {(title || status || headerRight) && (
          <div class="px-6 pt-5 pb-2 flex justify-between items-center z-1 relative border-b border-ruriOutline text-ruriOnSurface">
            <div class="flex items-center gap-3">
              {title && (
                <div class="text-[11px] font-sans font-medium uppercase tracking-widest text-ruriOnSurface group-hover:text-ruriOnSurface transition-colors duration-300">
                  {title}
                </div>
              )}
            </div>

            <div class="flex items-center gap-3">
              {status && (
                <span class="font-mono text-[10px] tracking-widest uppercase text-ruriOnSurfaceMuted group-hover:text-ruriOnSurface font-semibold transition-colors duration-300">
                  {status}
                </span>
              )}
              {headerRight}
            </div>
          </div>
        )}

        {/* Main Content Area - Text on Surface */}
        <div
          class={`${
            noPadding ? 'p-0' : 'p-6'
          } flex-1 relative z-1 flex flex-col text-ruriOnSurface`.trim()}
        >
          {children}
        </div>

        {/* Optional Integrated HUD Footer */}
        {footer && (
          <div class="px-6 py-2 border-t border-ruriOutline text-xs font-mono flex justify-between items-center z-1 relative bg-ruriSurface/40 backdrop-blur-sm text-ruriOnSurfaceMuted">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

import type { JSX } from 'hono/jsx'
import { Corners } from '../core/Corners'
import { getVariantClasses, type ThemeVariant } from '../core/theme'
import { STANDARD_HEX_CLIP } from '../core/constants'

/**
 * Props for the HoneycombImage tactical image container.
 */
export interface HoneycombImageProps extends JSX.HTMLAttributes {
  src: string
  alt?: string
  variant?: ThemeVariant
  header?: string
  footer?: string
  columns?: number
  rows?: number
  /** Gap displacement in pixels when resting (default: 8px) */
  gap?: number
  /** Base width of each hex tile in pixels (default: 76px) */
  hexSize?: number
  /** Whether to wrap in panel styling (border, corners, shadow). Default: false */
  withPanel?: boolean
  class?: string
}

/**
 * Tactical media component that splits images into an interactive hexagonal grid array.
 */
export function HoneycombImage({
  src,
  alt = '',
  variant = 'default',
  header,
  footer,
  columns = 6,
  rows = 3,
  gap = 8,
  hexSize = 100,
  withPanel = false,
  class: className = '',
  ...props
}: HoneycombImageProps) {
  const vStyles = getVariantClasses(variant)
  const colorHex = vStyles.hex

  const hexClip = STANDARD_HEX_CLIP

  // Standard flat-top hex ratio: height/width = sqrt(3)/2 ≈ 0.8660254
  const tileWidth = hexSize
  const tileHeight = hexSize * (Math.sqrt(3) / 2)

  // Base stride is strictly 0 gap so hexes lock together seamlessly on hover
  const colStride = tileWidth * 0.75
  const rowStride = tileHeight

  const totalWidth = (columns - 1) * colStride + tileWidth
  const totalHeight = (rows - 1) * rowStride + tileHeight + rowStride * 0.5

  const centerCol = (columns - 1) / 2
  const centerRow = (rows - 1) / 2

  const widthPct = (tileWidth / totalWidth) * 100
  const heightPct = (tileHeight / totalHeight) * 100
  const bgSizeXPct = (totalWidth / tileWidth) * 100
  const bgSizeYPct = (totalHeight / tileHeight) * 100

  const tiles: Array<{
    id: string
    row: number
    col: number
    leftPct: number
    topPct: number
    bgPosXPct: number
    bgPosYPct: number
    dx: number
    dy: number
    delay: number
  }> = []

  for (let c = 0; c < columns; c++) {
    const isOddCol = c % 2 === 1
    const colOffset = c * colStride
    const vertOffset = isOddCol ? rowStride * 0.5 : 0

    const dirX = c - centerCol

    for (let r = 0; r < rows; r++) {
      const topPos = r * rowStride + vertOffset
      const rowDirY = r - centerRow + (isOddCol ? 0.25 : 0)

      // Displacement offsets added only during resting state
      const dx = Math.round(dirX * gap)
      const dy = Math.round(rowDirY * gap)
      const delay = (c + r) * 30

      const leftPct = (colOffset / totalWidth) * 100
      const topPct = (topPos / totalHeight) * 100
      const bgPosXPct = totalWidth === tileWidth ? 0 : (colOffset / (totalWidth - tileWidth)) * 100
      const bgPosYPct = totalHeight === tileHeight ? 0 : (topPos / (totalHeight - tileHeight)) * 100

      tiles.push({
        id: `hex-shard-${c}-${r}`,
        row: r,
        col: c,
        leftPct,
        topPct,
        bgPosXPct,
        bgPosYPct,
        dx,
        dy,
        delay
      })
    }
  }

  const renderMediaCanvas = () => (
    <div
      class="relative w-full max-w-full transition-all duration-300"
      style={{
        aspectRatio: `${totalWidth} / ${totalHeight}`,
        contain: 'layout paint'
      }}
    >
      {tiles.map((tile) => (
        <div
          key={tile.id}
          class="absolute transition-all duration-500 ease-out group-hover:!transform-none group-hover:!z-20"
          style={{
            left: `${tile.leftPct}%`,
            top: `${tile.topPct}%`,
            width: `${widthPct}%`,
            height: `${heightPct}%`,
            transform: `translate3d(${tile.dx}px, ${tile.dy}px, 0px) scale3d(0.96, 0.96, 1)`,
            willChange: 'transform',
            transitionDelay: `${tile.delay}ms`
          }}
        >
          {/* Outer Hexagon Seam Frame (Border dissolves to 0 on hover so hexes fuse seamlessly) */}
          <div
            class="w-full h-full p-[1.5px] transition-all duration-500 group-hover:p-0 group-hover:bg-transparent group-hover:shadow-none"
            style={{
              clipPath: hexClip,
              backgroundColor: colorHex,
              color: colorHex
            }}
          >
            {/* Inner Interlocking Image Tile (Un-squished photo) */}
            <div
              class="w-full h-full bg-ruriVoid overflow-hidden transition-all duration-500 opacity-90 group-hover:opacity-100"
              style={{
                clipPath: hexClip,
                backgroundImage: `url(${src})`,
                backgroundSize: `${bgSizeXPct}% ${bgSizeYPct}%`,
                backgroundPosition: `${tile.bgPosXPct}% ${tile.bgPosYPct}%`
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )

  // Panel mode - with border, corners, shadow
  if (withPanel) {
    return (
      <div
        class={`relative ruri-panel-wrapper group block w-[88%] sm:w-full mx-auto sm:mx-0 cursor-pointer ${className}`.trim()}
        style={{ filter: vStyles.dropShadow }}
        {...props}
      >
        <div
          class={`relative w-full h-full border overflow-visible transition-colors duration-300 ${vStyles.bgClass}`}
          style={{ borderColor: colorHex, color: colorHex }}
        >
          <Corners variant="panel" color={colorHex} class={vStyles.textClass} />

          {(header || footer) && (
            <div
              class="px-4 py-3 sm:py-2 text-xs font-mono font-bold uppercase tracking-widest border-b flex justify-between items-center z-10 relative min-h-[40px] sm:min-h-[34px]"
              style={{ borderColor: colorHex, color: colorHex }}
            >
              {header ? (
                <div class="flex items-center gap-2">
                  <svg width="8" height="6.93" viewBox="0 0 1000 866" class="fill-current">
                    <use href="#ruri-hex-symbol" />
                  </svg>
                  <span>{header}</span>
                </div>
              ) : <div />}
              {footer && (
                <span class="text-[10px] opacity-70 font-mono">{footer}</span>
              )}
            </div>
          )}

          {/* Media Canvas Container */}
          <div class="relative w-full pt-6 pb-4 sm:p-8 bg-ruriSurface/90 overflow-visible flex justify-center items-center">
            {renderMediaCanvas()}

            {/* CRT Scanline Overlay */}
            <div class="ruri-crt-overlay z-30 pointer-events-none" />
          </div>
        </div>
      </div>
    )
  }

  // No panel mode - just the hex grid without border/corners/shadow (breaks out past container edges, 88% width on mobile)
  return (
    <div
      class={`relative group block w-[88%] sm:w-[calc(100%+4rem)] mx-auto sm:-mx-8 max-w-none cursor-pointer ${className}`.trim()}
      {...props}
    >
      <div class="relative w-full h-full overflow-visible">
        {(header || footer) && (
          <div
            class="px-4 py-3 sm:py-2 text-xs font-mono font-bold uppercase tracking-widest border-b flex justify-between items-center z-10 relative min-h-[40px] sm:min-h-[34px]"
            style={{ borderColor: colorHex, color: colorHex }}
          >
            {header ? (
              <div class="flex items-center gap-2">
                <svg width="8" height="6.93" viewBox="0 0 1000 866" class="fill-current">
                  <use href="#ruri-hex-symbol" />
                </svg>
                <span>{header}</span>
              </div>
            ) : <div />}
            {footer && (
              <span class="text-[10px] opacity-70 font-mono">{footer}</span>
            )}
          </div>
        )}

        {/* Media Canvas Container */}
        <div class="relative w-full pt-5 sm:pt-8 px-2 sm:px-4 pb-2 sm:pb-4 overflow-visible flex justify-center items-center">
          {renderMediaCanvas()}

          {/* CRT Scanline Overlay */}
          <div class="ruri-crt-overlay z-30 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}

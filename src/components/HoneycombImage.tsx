import { Corners } from './Corners'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface HoneycombImageProps {
  src: string
  alt?: string
  variant?: ThemeVariant
  headerText?: string
  columns?: number
  rows?: number
  gap?: number // Gap spacing in pixels when resting
  class?: string
  [key: string]: any
}

export function HoneycombImage({
  src,
  alt = '',
  variant = 'default',
  headerText,
  columns = 5,
  rows = 3,
  gap = 8,
  class: className = '',
  ...props
}: HoneycombImageProps) {
  const vStyles = getVariantClasses(variant)
  const colorHex = vStyles.hex

  const hexClip = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'

  // even-q flat-top hex grid algorithm:
  // Flat-top hex relative width = 100% / (1 + (columns - 1) * 0.75)
  // Flat-top hex relative height = 100% / (rows + 0.5)
  const hexWidthPercent = 100 / (1 + (columns - 1) * 0.75)
  const hexHeightPercent = 100 / (rows + 0.5)

  const centerCol = (columns - 1) / 2
  const centerRow = (rows - 1) / 2

  const tiles: Array<{
    id: string
    row: number
    col: number
    leftPercent: number
    topPercent: number
    dx: number
    dy: number
    bgX: number
    bgY: number
    delay: number
  }> = []

  for (let c = 0; c < columns; c++) {
    const isOddCol = c % 2 === 1
    const colOffset = c * (hexWidthPercent * 0.75)
    const vertOffset = isOddCol ? hexHeightPercent * 0.5 : 0

    // Dispersion vector from center to create initial gaps / separation
    const dirX = c - centerCol
    const dirY = (isOddCol ? (rows / 2 - 0.25) : 0)

    for (let r = 0; r < rows; r++) {
      const topPos = r * hexHeightPercent + vertOffset
      const rowDirY = (r - centerRow) + dirY

      // Gap displacement vector in pixels
      const dx = Math.round(dirX * gap)
      const dy = Math.round(rowDirY * gap)
      const delay = (c + r) * 30

      // Exact background position percentages for un-squished photo flow
      const bgX = (colOffset / (100 - hexWidthPercent)) * 100
      const bgY = (topPos / (100 - hexHeightPercent)) * 100

      tiles.push({
        id: `hex-shard-${c}-${r}`,
        row: r,
        col: c,
        leftPercent: colOffset,
        topPercent: topPos,
        dx,
        dy,
        bgX: isNaN(bgX) ? 50 : bgX,
        bgY: isNaN(bgY) ? 50 : bgY,
        delay
      })
    }
  }

  const bgWidthScale = (100 / hexWidthPercent) * 100
  const bgHeightScale = (100 / hexHeightPercent) * 100

  return (
    <div
      class={`relative ruri-panel-wrapper group inline-block w-full cursor-pointer ${className}`.trim()}
      style={{ filter: vStyles.dropShadow }}
      {...props}
    >
      <div
        class={`relative w-full h-full border overflow-hidden transition-colors duration-300 ${vStyles.bgClass}`}
        style={{ borderColor: colorHex }}
      >
        <Corners variant="panel" class={vStyles.textClass} />

        {headerText && (
          <div
            class="px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest border-b flex justify-between items-center z-10 relative"
            style={{ borderColor: colorHex, color: colorHex }}
          >
            <div class="flex items-center gap-2">
              <svg width="8" height="8" viewBox="0 0 8 8" class="fill-current">
                <polygon points="2,0 6,0 8,4 6,8 2,8 0,4" />
              </svg>
              <span>{headerText}</span>
            </div>
            <span class="text-[10px] opacity-70 font-mono">[ HOVER TO ASSEMBLE HEXES ]</span>
          </div>
        )}

        {/* Media Canvas Area */}
        <div class="relative w-full aspect-video p-6 bg-ruriSurface/90 overflow-hidden">
          <div class="relative w-full h-full">
            {tiles.map((tile) => (
              <div
                key={tile.id}
                class="absolute transition-all duration-500 ease-out group-hover:!transform-none group-hover:!z-20"
                style={{
                  left: `${tile.leftPercent}%`,
                  top: `${tile.topPercent}%`,
                  width: `${hexWidthPercent}%`,
                  height: `${hexHeightPercent}%`,
                  transform: `translate(${tile.dx}px, ${tile.dy}px) scale(0.95)`,
                  transitionDelay: `${tile.delay}ms`
                }}
              >
                {/* Outer Hexagon Seam Frame (Fades out edges on gather) */}
                <div
                  class="w-full h-full p-[1.5px] transition-all duration-500 group-hover:p-0 group-hover:shadow-none"
                  style={{
                    clipPath: hexClip,
                    backgroundColor: colorHex,
                    color: colorHex
                  }}
                >
                  {/* Inner Interlocking Image Tile (Un-squished photo) */}
                  <div
                    class="w-full h-full bg-ruriVoid overflow-hidden transition-all duration-500"
                    style={{
                      clipPath: hexClip,
                      backgroundImage: `url(${src})`,
                      backgroundSize: `${bgWidthScale}% ${bgHeightScale}%`,
                      backgroundPosition: `${tile.bgX}% ${tile.bgY}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* CRT Scanline Overlay */}
          <div
            class="absolute inset-0 pointer-events-none opacity-15 mix-blend-overlay z-30"
            style={{ background: 'repeating-linear-gradient(to bottom, transparent 0, transparent 2px, black 2px, black 4px)' }}
          />
        </div>
      </div>
    </div>
  )
}
import type { Child, JSX } from 'hono/jsx'
import { HexMenu, type HexMenuItem } from '../actions/HexMenu'
import { getVariantClasses, type ThemeVariant } from '../core/theme'
import { Corners } from '../core/Corners'

export interface CarouselItem {
  id: string
  row?: number
  col?: number
  title?: string
  code?: string
  src: string
  alt?: string
  description?: string
  variant?: ThemeVariant
  icon?: Child
}

/**
 * Props for the HoneycombCarousel component.
 */
export interface HoneycombCarouselProps extends JSX.HTMLAttributes {
  items: CarouselItem[]
  hexSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  /** Position of the hexagonal picker grid relative to the image stage (default: 'left') */
  pickerPosition?: 'left' | 'right' | 'top' | 'bottom'
  class?: string
}

/**
 * Interactive media carousel driven by hexagonal navigation controls and slide telemetry overlays.
 */
export function HoneycombCarousel({
  items,
  hexSize = 'lg',
  pickerPosition = 'left',
  class: className = '',
  ...props
}: HoneycombCarouselProps) {
  if (!items || items.length === 0) return null

  const layoutClasses = {
    left: 'flex-col md:flex-row',
    right: 'flex-col md:flex-row-reverse',
    top: 'flex-col',
    bottom: 'flex-col-reverse'
  }

  const columnsPerRow = 3

  // Map carousel items into HexMenuItem coordinates and styles
  const menuItems: HexMenuItem[] = items.map((item, index) => {
    const r = item.row !== undefined ? item.row : Math.floor(index / columnsPerRow)
    const c = item.col !== undefined ? item.col : (index % columnsPerRow) + 1
    const code =
      item.code || (item.title ? item.title.substring(0, 3).toUpperCase() : `0${index + 1}`)
    const variant = item.variant || 'default'
    const vStyles = getVariantClasses(variant)

    return {
      id: item.id,
      forId: `ruri-carousel-input-${item.id}`,
      row: r,
      col: c,
      label: code,
      src: item.src,
      icon: item.icon,
      variant,
      color: vStyles.hex
    }
  })

  return (
    <div
      class={`relative w-full flex items-center gap-8 ${
        layoutClasses[pickerPosition] || layoutClasses.left
      } ${className}`.trim()}
      {...props}
    >
      {/* Hidden radio inputs for zero-JS CSS peer slide selection */}
      {items.map((item, index) => (
        <input
          type="radio"
          name="ruri-carousel-nav"
          id={`ruri-carousel-input-${item.id}`}
          class="peer hidden"
          checked={index === 0}
        />
      ))}

      {/* Embedded CSS rules for active hex highlighting and main inspector slide switching */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            ${items
              .map(
                (item) => `
              #ruri-carousel-input-${item.id}:checked ~ div label[for="ruri-carousel-input-${item.id}"] .group\\/hex {
                transform: scale(1.22) !important;
                z-index: 40 !important;
                filter: drop-shadow(0 0 10px currentColor) !important;
              }
              #ruri-carousel-input-${item.id}:checked ~ .carousel-inspector-stage .slide-${item.id} {
                opacity: 1 !important;
                pointer-events: auto !important;
                transform: scale(1);
              }
            `
              )
              .join('\n')}
          `
        }}
      />

      {/* SECTION 1: Reused HexMenu Navigation Grid */}
      <div class="flex justify-center items-center p-2">
        <HexMenu items={menuItems} size={hexSize} gap={6} />
      </div>

      {/* SECTION 2: Active Main Inspector Display Stage */}
      <div class="carousel-inspector-stage relative w-full md:w-2/3 aspect-video ruri-panel-wrapper rounded-sm overflow-hidden border border-ruriOutline">
        <Corners variant="panel" />

        {items.map((item, index) => {
          const variant = item.variant || 'default'
          const vStyles = getVariantClasses(variant)

          return (
            <div
              key={item.id}
              class={`slide-${item.id} absolute inset-0 opacity-0 pointer-events-none transition-all duration-500 transform scale-95 flex flex-col bg-ruriSurface`}
            >
              <img
                src={item.src}
                alt={item.alt || item.title || ''}
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover"
              />

              {/* CRT Overlay */}
              <div class="ruri-crt-overlay" />

              {/* HUD Telemetry Footer Overlay */}
              <div
                class="absolute bottom-3 left-3 right-3 p-3 bg-ruriVoid/85 backdrop-blur-sm border flex justify-between items-center text-xs font-mono"
                style={{ borderColor: vStyles.hex, color: vStyles.hex }}
              >
                <div class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-current animate-pulse" />
                  <span class="font-bold uppercase tracking-wider">{item.title || item.id}</span>
                </div>
                <span class="text-[10px] opacity-80">
                  {item.description || `STREAM // 0${index + 1}`}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

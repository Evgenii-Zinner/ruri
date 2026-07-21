import { stretchedHexClip } from './constants'

export interface CarouselItem {
  id: string
  src: string
  alt?: string
}

export interface HoneycombCarouselProps {
  items: CarouselItem[]
  class?: string
  [key: string]: any
}

export function HoneycombCarousel({
  items,
  class: className = '',
  ...props
}: HoneycombCarouselProps) {
  if (!items || items.length === 0) return null

  // Ensure first item is active by default


  return (
    <div class={`relative w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 ${className}`.trim()} {...props}>
      {/* Hidden inputs to manage state via CSS peer */}
      {items.map((item, index) => (
        <input
          type="radio"
          name="honeycomb-carousel"
          id={`carousel-${item.id}`}
          class="peer hidden"
          checked={index === 0}
        />
      ))}

      {/* Main Active Central Cell (Flat-top hex) */}
      <div class="relative w-full md:w-2/3 aspect-video ruri-panel-wrapper">
        <div
          class="relative w-full h-full border border-ruriPrimary/30 bg-ruriPrimary/5 overflow-hidden transition-all duration-500"
          style={{ clipPath: stretchedHexClip }}
        >
          {items.map((item) => (
            <div
              class="absolute inset-0 opacity-0 transition-opacity duration-500"
              style={{
                // We use a trick with nth-of-type or explicit ID targeting to show active image.
                // Because we can't easily target a non-sibling via `peer:checked`,
                // we'll wrap the inputs and the visual content in the same parent.
              }}
            >
              <img src={item.src} alt={item.alt || ''} class="w-full h-full object-cover opacity-80" />
            </div>
          ))}

          {/* Style block to map peer checked states to active central images */}
          <style dangerouslySetInnerHTML={{__html: `
            ${items.map(item => `
              #carousel-${item.id}:checked ~ div .carousel-main-${item.id} {
                opacity: 1 !important;
                z-index: 10;
              }
            `).join('\n')}
          `}} />

          {items.map((item) => (
             <div class={`absolute inset-0 opacity-0 transition-opacity duration-500 carousel-main-${item.id} pointer-events-none`}>
                <img src={item.src} alt={item.alt || ''} class="w-full h-full object-cover opacity-80" />
                <div class="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay" style={{ background: 'repeating-linear-gradient(to bottom, transparent 0, transparent 2px, black 2px, black 4px)' }}></div>
                <div class="absolute bottom-4 left-6 px-3 py-1 bg-black/60 border border-ruriPrimary/50 text-ruriPrimary text-xs font-mono backdrop-blur-sm">
                  SYS.IMG // {item.id.toUpperCase()}
                </div>
             </div>
          ))}

           {/* HUD overlay for main cell */}
           <div class="absolute inset-0 pointer-events-none z-20 border-[2px] border-ruriPrimary/40" style={{ clipPath: stretchedHexClip }}></div>
        </div>
      </div>

      {/* Honeycomb Preview Ring (Grid of small flat-top hexes) */}
      <div class="relative w-full md:w-1/3 flex flex-wrap justify-center gap-2">
        <style dangerouslySetInnerHTML={{__html: `
            ${items.map(item => `
              #carousel-${item.id}:checked ~ div label[for="carousel-${item.id}"] .preview-hex-border {
                border-color: rgb(var(--ruri-primary-rgb)) !important;
                background-color: rgba(var(--ruri-primary-rgb), 0.2) !important;
                filter: drop-shadow(0 0 6px rgba(var(--ruri-primary-rgb), 0.8));
                z-index: 20;
              }
               #carousel-${item.id}:checked ~ div label[for="carousel-${item.id}"] {
                transform: scale(1.1);
               }
            `).join('\n')}
        `}} />

        {items.map((item) => (
          <label
            for={`carousel-${item.id}`}
            class="relative w-20 h-[70px] cursor-pointer transition-transform duration-300 hover:scale-105 z-10"
          >
            <div
              class="preview-hex-border absolute inset-0 border-[1.5px] border-ruriPrimary/30 bg-ruriPrimary/5 transition-all duration-300"
              style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
            ></div>
            <div
              class="absolute inset-[3px] bg-black overflow-hidden"
              style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
            >
              <img src={item.src} alt={item.alt || ''} class="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </label>
        ))}
      </div>
    </div>
  )
}
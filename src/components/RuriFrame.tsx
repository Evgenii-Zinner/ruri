import type { Child } from 'hono/jsx'

export interface RuriFrameProps {
  children?: Child
  variant?: 'chamfer' | 'sci-fi' | 'corners'
  class?: string
  bgClass?: string
  contentClass?: string
  title?: string
  [key: string]: any
}

export function RuriFrame({
  children,
  variant = 'chamfer',
  class: className = '',
  bgClass = '',
  contentClass = 'p-5 flex-1 w-full flex flex-col',
  title,
  ...props
}: RuriFrameProps) {
  const isChamfer = variant === 'chamfer'
  const isSciFi = variant === 'sci-fi'
  const isCorners = variant === 'corners'

  // Apply default text-ruriPrimary only if no custom text-color is specified
  const hasColor = className.includes('text-')
  const colorClass = hasColor ? '' : 'text-ruriPrimary'

  return (
    <div class={`ruri-frame-wrapper relative group flex flex-col w-full ${colorClass} ${className}`.trim()} {...props}>
      {/* Background Layer with custom clip-path */}
      <div 
        class={`ruri-frame-bg absolute inset-0 -z-1 transition-all duration-300 ${
          isChamfer ? 'ruri-clip-chamfer' : isSciFi ? 'ruri-clip-sci-fi' : ''
        } ${bgClass}`.trim()} 
      />

      {/* SVG Outline Segments (Undistorted Corners + Responsive Edges) */}
      <div class="ruri-frame-border absolute inset-0 pointer-events-none -z-1" aria-hidden="true">
        {isChamfer && (
          <div class="absolute inset-0 flex pointer-events-none">
            {/* simple bottom underline */}
            <div class="flex-1 flex items-end">
              <span class="w-full h-[1.5px] bg-current opacity-40 group-hover:opacity-90 transition-opacity" />
            </div>
            {/* diagonal bottom-right cut (perfect 45deg slope matching button height) */}
            <svg class="h-full aspect-square overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" stroke-width="1.5" class="opacity-40 group-hover:opacity-90 transition-opacity" vector-effect="non-scaling-stroke" />
            </svg>
          </div>
        )}

        {isSciFi && (
          <>
            {/* straight lines */}
            <span class="absolute top-0 left-[12px] right-[12px] h-[1px] bg-current opacity-35 group-hover:opacity-80 transition-opacity" />
            <span class="absolute right-0 top-[12px] bottom-[12px] w-[1px] bg-current opacity-35 group-hover:opacity-80 transition-opacity" />
            <span class="absolute bottom-0 left-[12px] right-[12px] h-[1px] bg-current opacity-35 group-hover:opacity-80 transition-opacity" />
            <span class="absolute left-0 top-[12px] bottom-[12px] w-[1px] bg-current opacity-35 group-hover:opacity-80 transition-opacity" />

            {/* 4 diagonal cuts */}
            <svg class="absolute top-0 left-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
              <line x1="12" y1="0" x2="0" y2="12" stroke="currentColor" stroke-width="1.2" class="opacity-35 group-hover:opacity-80 transition-opacity" />
            </svg>
            <svg class="absolute top-0 right-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
              <line x1="0" y1="0" x2="12" y2="12" stroke="currentColor" stroke-width="1.2" class="opacity-35 group-hover:opacity-80 transition-opacity" />
            </svg>
            <svg class="absolute bottom-0 right-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
              <line x1="0" y1="12" x2="12" y2="0" stroke="currentColor" stroke-width="1.2" class="opacity-35 group-hover:opacity-80 transition-opacity" />
            </svg>
            <svg class="absolute bottom-0 left-0 w-[12px] h-[12px]" viewBox="0 0 12 12">
              <line x1="0" y1="0" x2="12" y2="12" stroke="currentColor" stroke-width="1.2" class="opacity-35 group-hover:opacity-80 transition-opacity" />
            </svg>

            {/* Sci-Fi Decorative Decals & Accents */}
            {/* Top status tick */}
            <span class="absolute -top-[3px] left-[24px] w-[16px] h-[3px] bg-current opacity-50 group-hover:opacity-90 transition-opacity" />
            <span class="absolute -top-[3px] left-[44px] w-[6px] h-[3px] bg-current opacity-30 group-hover:opacity-75 transition-opacity" />
            
            {/* Bottom status tick */}
            <span class="absolute -bottom-[3px] right-[24px] w-[20px] h-[3px] bg-current opacity-60 group-hover:opacity-100 transition-opacity" />
            <span class="absolute -bottom-[3px] right-[48px] w-[8px] h-[3px] bg-current opacity-30 group-hover:opacity-75 transition-opacity" />

            {/* Corner Bracket Accents (Thicker lines on corners) */}
            <span class="absolute top-[2px] left-[14px] w-[8px] h-[1px] bg-current opacity-80" />
            <span class="absolute top-[14px] left-[2px] w-[1px] h-[8px] bg-current opacity-80" />
            <span class="absolute top-[2px] right-[14px] w-[8px] h-[1px] bg-current opacity-80" />
            <span class="absolute top-[14px] right-[2px] w-[1px] h-[8px] bg-current opacity-80" />
          </>
        )}

        {isCorners && (
          <>
            {/* standard rectangle thin border */}
            <span class="absolute inset-0 border border-current opacity-20 group-hover:opacity-50 transition-opacity" />
            
            {/* Corner bracket guides */}
            <span class="absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
            <span class="absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
            <span class="absolute bottom-[-1px] left-[-1px] w-[10px] h-[10px] border-b border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
            <span class="absolute bottom-[-1px] right-[-1px] w-[10px] h-[10px] border-b border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
          </>
        )}
      </div>

      {/* Frame Header (optional title) */}
      {title && (
        <div class="px-5 pt-4 text-[10px] font-mono uppercase tracking-widest opacity-60 group-hover:opacity-90 transition-opacity">
          {title}
        </div>
      )}

      {/* Inner Content wrapper */}
      <div class={`relative z-10 w-full h-full ${contentClass}`.trim()}>
        {children}
      </div>
    </div>
  )
}

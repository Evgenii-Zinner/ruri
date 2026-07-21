import type { Child } from 'hono/jsx'

export interface FrameProps {
  children?: Child
  variant?: 'corners' | 'default'
  class?: string
  bgClass?: string
  contentClass?: string
  title?: string
  [key: string]: any
}

export function Frame({
  children,
  variant = 'corners',
  class: className = '',
  bgClass = '',
  contentClass = 'p-5 flex-1 w-full flex flex-col',
  title,
  ...props
}: FrameProps) {
  // Apply default text-ruriPrimary only if no custom text-color is specified
  const hasColor = className.includes('text-')
  const colorClass = hasColor ? '' : 'text-ruriPrimary'

  return (
    <div class={`ruri-frame-wrapper relative group flex flex-col w-full ${colorClass} ${className}`.trim()} {...props}>
      {/* Background Layer */}
      <div class={`ruri-frame-bg absolute inset-0 -z-1 transition-all duration-300 ${bgClass}`.trim()} />

      {/* Frame Outline & Corner Guide Brackets */}
      <div class="ruri-frame-border absolute inset-0 pointer-events-none -z-1" aria-hidden="true">
        {/* standard rectangle thin border */}
        <span class="absolute inset-0 border border-current opacity-20 group-hover:opacity-50 transition-opacity" />

        {/* Corner bracket guides */}
        <span class="absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
        <span class="absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
        <span class="absolute bottom-[-1px] left-[-1px] w-[10px] h-[10px] border-b border-l border-current opacity-70 group-hover:opacity-100 transition-opacity" />
        <span class="absolute bottom-[-1px] right-[-1px] w-[10px] h-[10px] border-b border-r border-current opacity-70 group-hover:opacity-100 transition-opacity" />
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

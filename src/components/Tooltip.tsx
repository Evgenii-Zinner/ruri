import type { Child } from 'hono/jsx'

export interface TooltipProps {
  children?: Child
  content: string | Child
  position?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
  class?: string
  [key: string]: any
}

export function Tooltip({
  children,
  content,
  position = 'top',
  delay = 200,
  class: className = '',
  ...props
}: TooltipProps) {
  return (
    <div
      class={`ruri-tooltip-wrapper inline-block relative ${className}`}
      data-ruri-tooltip
      data-tooltip-position={position}
      data-tooltip-delay={delay}
      {...props}
    >
      <div class="ruri-tooltip-trigger">
        {children}
      </div>
      <div
        class="ruri-tooltip-content absolute z-50 hidden opacity-0 transition-opacity duration-200 pointer-events-none"
        role="tooltip"
      >
        <div class="ruri-panel-wrapper relative group flex flex-col bg-black/90 border border-ruriPrimary/40 shadow-[0_0_10px_rgba(var(--ruri-primary-rgb),0.3)] px-3 py-1.5 rounded-sm whitespace-nowrap text-xs font-mono text-ruriText">
          <span class="ruri-panel-corner tl !w-1 !h-1" aria-hidden="true"></span>
          <span class="ruri-panel-corner tr !w-1 !h-1" aria-hidden="true"></span>
          <span class="ruri-panel-corner bl !w-1 !h-1" aria-hidden="true"></span>
          <span class="ruri-panel-corner br !w-1 !h-1" aria-hidden="true"></span>

          <div class="relative z-1">
            {content}
          </div>
          <svg class="ruri-tooltip-arrow absolute w-[10px] h-[5px] text-black drop-shadow-[0_0_2px_rgba(var(--ruri-primary-rgb),0.5)]" viewBox="0 0 10 5" aria-hidden="true" style="margin-left: -1px; margin-top: -1px;">
            <polygon points="0,0 10,0 5,5" fill="currentColor" stroke="rgba(var(--ruri-primary-rgb),0.4)" stroke-width="1" />
          </svg>
        </div>
      </div>
    </div>
  )
}

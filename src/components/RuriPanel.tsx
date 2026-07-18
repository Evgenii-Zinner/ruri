import type { Child } from 'hono/jsx'

export interface RuriPanelProps {
  children?: Child
  class?: string
  title?: string
  status?: string
  [key: string]: any
}

export function RuriPanel({
  children,
  class: className = '',
  title,
  status = 'SYS.ON // LNK.A',
  ...props
}: RuriPanelProps) {
  return (
    <div class={`ruri-panel-wrapper relative group flex flex-col w-full ${className}`.trim()} {...props}>
      {/* High-fidelity Corner accents directly on the borders */}
      <span class="ruri-panel-corner tl" aria-hidden="true"></span>
      <span class="ruri-panel-corner tr" aria-hidden="true"></span>
      <span class="ruri-panel-corner bl" aria-hidden="true"></span>
      <span class="ruri-panel-corner br" aria-hidden="true"></span>

      <div class="ruri-panel-bg overflow-hidden flex flex-col h-full w-full">
        {/* HUD Header Bar */}
        {title && (
          <div class="px-6 pt-5 text-ruriPrimary/80 text-[11px] font-sans font-light uppercase tracking-widest z-1 relative group-hover:text-ruriPrimary transition-colors duration-300">
            {title}
          </div>
        )}
        
        {/* Main Content Area */}
        <div class="p-6 flex-1 relative z-1 flex flex-col">
          {children}
        </div>
      </div>
    </div>
  )
}

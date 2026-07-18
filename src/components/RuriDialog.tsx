import type { Child } from 'hono/jsx'

export interface RuriDialogProps {
  children?: Child
  class?: string
  title?: string
  isOpen?: boolean
  position?: 'center' | 'default'
  id?: string
  [key: string]: any
}

export function RuriDialog({
  children,
  class: className = '',
  title,
  isOpen = false,
  position = 'center',
  id,
  ...props
}: RuriDialogProps) {
  const alignClass = position === 'center' ? 'items-center justify-center' : 'items-start justify-center pt-20'
  const displayClass = isOpen ? 'flex' : 'hidden'

  return (
    <div
      id={id}
      class={`ruri-dialog-backdrop fixed inset-0 z-50 ${displayClass} ${alignClass}`}
      data-ruri-dialog
      aria-modal="true"
      aria-labelledby={title ? `${id}-title` : undefined}
      role="dialog"
      {...props}
    >
      <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" aria-hidden="true" data-dialog-close></div>

      <div
        class={`ruri-dialog-container relative w-full max-w-lg ${className}`}
        tabindex={-1}
      >
        <div class="ruri-panel-wrapper relative group flex flex-col w-full bg-black/80 border border-ruriPrimary/30 shadow-[0_0_15px_rgba(var(--ruri-primary-rgb),0.2)]">
          <span class="ruri-panel-corner tl" aria-hidden="true"></span>
          <span class="ruri-panel-corner tr" aria-hidden="true"></span>
          <span class="ruri-panel-corner bl" aria-hidden="true"></span>
          <span class="ruri-panel-corner br" aria-hidden="true"></span>

          <div class="ruri-panel-bg overflow-hidden flex flex-col h-full w-full">
            <div class="flex justify-between items-center px-6 pt-5 pb-2 border-b border-ruriPrimary/20">
              {title && (
                <h2 id={`${id}-title`} class="text-ruriPrimary/80 text-[11px] font-sans font-light uppercase tracking-widest relative z-1 group-hover:text-ruriPrimary transition-colors duration-300">
                  {title}
                </h2>
              )}
              <button
                class="ruri-dialog-close text-ruriPrimary/60 hover:text-ruriPrimary transition-colors relative z-1 flex items-center justify-center w-6 h-6 rounded hover:bg-ruriPrimary/10 cursor-pointer"
                aria-label="Close dialog"
                data-dialog-close
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 3L3 9M3 3l6 6"/>
                </svg>
              </button>
            </div>

            <div class="p-6 relative z-1 flex flex-col">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

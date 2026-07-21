import type { Child } from 'hono/jsx'
import { Panel } from './Panel'

export interface DialogProps {
  children?: Child
  class?: string
  title?: string
  isOpen?: boolean
  position?: 'center' | 'default'
  id?: string
  [key: string]: any
}

export function Dialog({
  children,
  class: className = '',
  title,
  isOpen = false,
  position = 'center',
  id,
  ...props
}: DialogProps) {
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
        <Panel class="bg-black/80 border border-ruriPrimary/30 shadow-[0_0_15px_rgba(var(--ruri-primary-rgb),0.2)]">
          <div class="flex justify-between items-center border-b border-ruriPrimary/20 pb-2 mb-4 -mt-2">
            {title ? (
              <h2 id={`${id}-title`} class="text-ruriPrimary/80 text-[11px] font-sans font-light uppercase tracking-widest relative z-1 group-hover:text-ruriPrimary transition-colors duration-300 m-0">
                {title}
              </h2>
            ) : <div />}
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

          <div class="relative z-1 flex flex-col">
            {children}
          </div>
        </Panel>
      </div>
    </div>
  )
}

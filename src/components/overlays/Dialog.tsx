import type { Child, JSX } from 'hono/jsx'
import { Panel } from '../layout/Panel'
import { Button } from '../actions/Button'

export interface DialogProps extends JSX.HTMLAttributes {
  children?: Child
  class?: string
  title?: string
  isOpen?: boolean
  position?: 'center' | 'default'
  id: string
  onConfirmText?: string
  onCancelText?: string
  showActions?: boolean
}

export function Dialog({
  children,
  class: className = '',
  title,
  isOpen = false,
  position = 'center',
  id,
  onConfirmText = 'OK',
  onCancelText = 'Cancel',
  showActions = false,
  ...props
}: DialogProps) {
  const alignClass =
    position === 'center' ? 'items-center justify-center' : 'items-start justify-center pt-20'
  const displayClass = isOpen ? 'flex' : 'hidden'

  return (
    <div
      id={id}
      class={`ruri-dialog-backdrop fixed inset-0 z-50 ${displayClass} ${alignClass}`}
      data-ruri-dialog
      aria-modal="true"
      role="dialog"
      {...props}
    >
      {/* Backdrop overlay (clicking aborts/closes modal) */}
      <div
        class="fixed inset-0 bg-[var(--ruri-backdrop-bg,rgba(2,6,12,0.75))] backdrop-blur-sm cursor-pointer"
        data-ruri-dialog-close="abort"
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        class={`relative w-full max-w-lg mx-4 z-10 max-h-[calc(100dvh-env(safe-area-inset-bottom)-2rem)] overflow-y-auto ${className}`}
      >
        <Panel class="bg-ruriVoid/95 border border-ruriPrimary/40 shadow-[0_0_30px_rgba(var(--ruri-primary-rgb),0.3)]">
          {/* Header */}
          <div class="flex justify-between items-center border-b border-ruriPrimary/20 pb-2 mb-4 -mt-2">
            {title ? (
              <h2 class="text-ruriPrimary text-xs font-sans font-light uppercase tracking-widest m-0">
                {title}
              </h2>
            ) : (
              <div />
            )}
            {/* HUD Icon-style Abort/Close Button */}
            <Button
              type="button"
              shape="icon"
              class="!w-6 !h-6"
              aria-label="Abort dialog"
              data-ruri-dialog-close="abort"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M9 3L3 9M3 3l6 6" />
              </svg>
            </Button>
          </div>

          {/* Content Body */}
          <div class="relative z-1 flex flex-col">{children}</div>

          {/* Optional Action Footer (OK, Cancel, Abort) */}
          {showActions && (
            <div class="flex justify-end gap-3 mt-6 pt-3 border-t border-ruriPrimary/15">
              <Button variant="neutral" data-ruri-dialog-close="cancel">
                {onCancelText}
              </Button>
              <Button variant="info" data-ruri-dialog-close="ok">
                {onConfirmText}
              </Button>
            </div>
          )}
        </Panel>
      </div>
    </div>
  )
}

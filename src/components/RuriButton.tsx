import type { Child } from 'hono/jsx'

export interface RuriButtonProps {
  children?: Child
  class?: string
  jitter?: boolean
  type?: 'button' | 'submit' | 'reset'
  [key: string]: any
}

export function RuriButton({
  children,
  class: className = '',
  jitter = false,
  type = 'button',
  ...props
}: RuriButtonProps) {
  const buttonClass = `ruri-button group ${jitter ? 'jitter' : ''} ${className}`.trim()

  return (
    <button type={type} class={buttonClass} {...props}>
      {/* Corner accent marks — small L-shapes that emphasise each corner */}
      <span class="ruri-btn-corner tl" aria-hidden="true"></span>
      <span class="ruri-btn-corner tr" aria-hidden="true"></span>
      <span class="ruri-btn-corner bl" aria-hidden="true"></span>
      <span class="ruri-btn-corner br" aria-hidden="true"></span>

      <span class="ruri-btn-label">{children}</span>
    </button>
  )
}

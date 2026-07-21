import type { Child } from 'hono/jsx'
import { Corners } from './Corners'

export interface ButtonProps {
  children?: Child
  class?: string
  jitter?: boolean
  type?: 'button' | 'submit' | 'reset'
  [key: string]: any
}

export function Button({
  children,
  class: className = '',
  jitter = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const buttonClass = `ruri-button group ${jitter ? 'jitter' : ''} ${className}`.trim()

  return (
    <button type={type} class={buttonClass} {...props}>
      {/* Corner accent marks — small L-shapes that emphasise each corner */}
      <Corners variant="button" />

      <span class="ruri-btn-label">{children}</span>
    </button>
  )
}

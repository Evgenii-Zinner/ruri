import type { Child } from 'hono/jsx'

export interface BoxProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function Box({ children, class: className = '', ...props }: BoxProps) {
  return (
    <div class={className} {...props}>
      {children}
    </div>
  )
}

import type { Child } from 'hono/jsx'
import { RuriPanel } from './RuriPanel'

export interface RuriBentoProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriBento({ children, class: className = '', ...props }: RuriBentoProps) {
  return (
    <div class={`ruri-bento-grid ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export interface RuriBentoItemProps {
  children?: Child
  class?: string
  title?: string
  status?: string
  [key: string]: any
}

export function RuriBentoItem({ children, class: className = '', title, status, ...props }: RuriBentoItemProps) {
  return (
    <RuriPanel title={title} status={status} class={`ruri-bento-item h-full ${className}`.trim()} {...props}>
      {children}
    </RuriPanel>
  )
}

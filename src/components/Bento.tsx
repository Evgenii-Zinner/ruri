import type { Child } from 'hono/jsx'
import { Panel } from './Panel'

export interface BentoProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function Bento({ children, class: className = '', ...props }: BentoProps) {
  return (
    <div class={`ruri-bento-grid ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export interface BentoItemProps {
  children?: Child
  class?: string
  title?: string
  status?: string
  [key: string]: any
}

export function BentoItem({ children, class: className = '', title, status, ...props }: BentoItemProps) {
  return (
    <div class={`ruri-bento-item h-full ${className}`.trim()} {...props}>
      <Panel title={title} status={status} class="h-full">
        {children}
      </Panel>
    </div>
  )
}

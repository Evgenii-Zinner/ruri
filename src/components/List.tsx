import type { Child } from 'hono/jsx'

export interface ListProps {
  children?: Child
  ordered?: boolean
  class?: string
  [key: string]: any
}

export function List({ children, ordered = false, class: className = '', ...props }: ListProps) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag class={`ruri-hex-list flex flex-col gap-2 ${ordered ? 'list-decimal pl-5' : 'list-none pl-1'} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}

export interface ListItemProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function ListItem({ children, class: className = '', ...props }: ListItemProps) {
  return (
    <li class={`relative text-ruriText/80 text-sm font-sans tracking-wide leading-relaxed ${className}`.trim()} {...props}>
      {children}
    </li>
  )
}

import type { Child } from 'hono/jsx'

export interface CodeProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function Code({ children, class: className = '', ...props }: CodeProps) {
  return (
    <code 
      class={`bg-ruriPrimary/15 text-ruriPrimary px-2 py-0.5 rounded font-mono text-xs border border-ruriPrimary/30 ${className}`.trim()} 
      {...props}
    >
      {children}
    </code>
  )
}

export interface CodeBlockProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function CodeBlock({ children, class: className = '', ...props }: CodeBlockProps) {
  return (
    <pre 
      class={`p-4 bg-ruriVoid/40 border border-ruriPrimary/15 rounded font-mono text-xs space-y-1 overflow-x-auto ${className}`.trim()}
      {...props}
    >
      {children}
    </pre>
  )
}

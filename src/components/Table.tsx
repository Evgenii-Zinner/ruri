import type { Child } from 'hono/jsx'

export interface TableProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function Table({
  children,
  class: className = '',
  ...props
}: TableProps) {
  return (
    <div class={`w-full overflow-x-auto ${className}`.trim()} {...props}>
      <table class="w-full text-left border-collapse font-mono text-sm text-ruriText/80">
        {children}
      </table>
    </div>
  )
}

export interface TableHeadProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function TableHead({ children, class: className = '', ...props }: TableHeadProps) {
  return (
    <thead class={`border-b border-ruriPrimary/30 bg-ruriPrimary/5 ${className}`.trim()} {...props}>
      {children}
    </thead>
  )
}

export interface TableBodyProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function TableBody({ children, class: className = '', ...props }: TableBodyProps) {
  return (
    <tbody class={`divide-y divide-ruriPrimary/10 ${className}`.trim()} {...props}>
      {children}
    </tbody>
  )
}

export interface TableRowProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function TableRow({ children, class: className = '', ...props }: TableRowProps) {
  return (
    <tr class={`transition-colors duration-200 hover:bg-ruriPrimary/10 hover:text-ruriPrimary hover:shadow-[0_0_10px_rgba(0,195,255,0.2)] ${className}`.trim()} {...props}>
      {children}
    </tr>
  )
}

export interface TableHeaderProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function TableHeader({ children, class: className = '', ...props }: TableHeaderProps) {
  return (
    <th class={`px-4 py-3 font-semibold text-ruriPrimary uppercase tracking-wider ${className}`.trim()} {...props}>
      {children}
    </th>
  )
}

export interface TableCellProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function TableCell({ children, class: className = '', ...props }: TableCellProps) {
  return (
    <td class={`px-4 py-3 whitespace-nowrap ${className}`.trim()} {...props}>
      {children}
    </td>
  )
}

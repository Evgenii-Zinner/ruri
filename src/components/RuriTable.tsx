import type { Child } from 'hono/jsx'

export interface RuriTableProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriTable({
  children,
  class: className = '',
  ...props
}: RuriTableProps) {
  return (
    <div class={`w-full overflow-x-auto ${className}`.trim()} {...props}>
      <table class="w-full text-left border-collapse font-mono text-sm text-ruriText/80">
        {children}
      </table>
    </div>
  )
}

export interface RuriTableHeadProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriTableHead({ children, class: className = '', ...props }: RuriTableHeadProps) {
  return (
    <thead class={`border-b border-ruriPrimary/30 bg-ruriPrimary/5 ${className}`.trim()} {...props}>
      {children}
    </thead>
  )
}

export interface RuriTableBodyProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriTableBody({ children, class: className = '', ...props }: RuriTableBodyProps) {
  return (
    <tbody class={`divide-y divide-ruriPrimary/10 ${className}`.trim()} {...props}>
      {children}
    </tbody>
  )
}

export interface RuriTableRowProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriTableRow({ children, class: className = '', ...props }: RuriTableRowProps) {
  return (
    <tr class={`transition-colors duration-200 hover:bg-ruriPrimary/10 hover:text-ruriPrimary hover:shadow-[0_0_10px_rgba(0,195,255,0.2)] ${className}`.trim()} {...props}>
      {children}
    </tr>
  )
}

export interface RuriTableHeaderProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriTableHeader({ children, class: className = '', ...props }: RuriTableHeaderProps) {
  return (
    <th class={`px-4 py-3 font-semibold text-ruriPrimary uppercase tracking-wider ${className}`.trim()} {...props}>
      {children}
    </th>
  )
}

export interface RuriTableCellProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function RuriTableCell({ children, class: className = '', ...props }: RuriTableCellProps) {
  return (
    <td class={`px-4 py-3 whitespace-nowrap ${className}`.trim()} {...props}>
      {children}
    </td>
  )
}

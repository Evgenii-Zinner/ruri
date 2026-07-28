import type { Child } from 'hono/jsx'

export interface TableProps {
  children?: Child
  headers?: string[]
  rows?: (string | Child)[][]
  class?: string
  gridLines?: boolean
  striped?: boolean
  stickyHeader?: boolean
  [key: string]: any
}

export function Table({
  children,
  headers,
  rows,
  class: className = '',
  gridLines = false,
  striped = false,
  stickyHeader = false,
  ...props
}: TableProps) {
  const gridClass = gridLines ? 'ruri-table-grid' : ''
  const stripedClass = striped ? 'ruri-table-striped' : ''
  const stickyClass = stickyHeader ? 'ruri-table-sticky' : ''

  const wrapperClass = `w-full overflow-x-auto ${
    stickyHeader ? 'max-h-[320px] overflow-y-auto' : ''
  } ${className}`.trim()
  const tableClass =
    `ruri-table ${gridClass} ${stripedClass} ${stickyClass}`.trim()

  return (
    <div class={wrapperClass} {...props}>
      <table class={tableClass}>
        {headers && (
          <TableHead>
            <TableRow>
              {headers.map((h) => (
                <TableHeader key={h}>{h}</TableHeader>
              ))}
            </TableRow>
          </TableHead>
        )}
        {rows && (
          <TableBody>
            {rows.map((row, idx) => (
              <TableRow key={idx}>
                {row.map((cell, cIdx) => (
                  <TableCell key={cIdx}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        )}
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
    <tr
      class={`transition-colors duration-200 hover:bg-ruriPrimary/10 hover:text-ruriPrimary ${className}`.trim()}
      {...props}
    >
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
    <th
      class={`px-4 py-3 font-semibold text-ruriPrimary uppercase tracking-wider ${className}`.trim()}
      {...props}
    >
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

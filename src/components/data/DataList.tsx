import type { Child } from 'hono/jsx'
import { Text } from '../core/Text'
import { Stack } from '../layout/Stack'
import { Cluster } from '../layout/Cluster'

export interface DataListProps {
  children?: Child
  class?: string
  [key: string]: any
}

export function DataList({ children, class: className = '', ...props }: DataListProps) {
  return (
    <Stack gap={2} class={className} {...props}>
      {children}
    </Stack>
  )
}

export interface DataRowProps {
  label: string
  value?: Child
  status?: string
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
  class?: string
  [key: string]: any
}

export function DataRow({
  label,
  value,
  status,
  variant = 'default',
  class: className = '',
  ...props
}: DataRowProps) {
  return (
    <Cluster
      justify="start"
      gap={2}
      class={`font-mono text-xs opacity-90 ${className}`.trim()}
      {...props}
    >
      <span class="opacity-70">{label}:</span>
      {value && <span>{value}</span>}
      {status && (
        <Text as="span" variant={variant} weight="bold">
          [{status}]
        </Text>
      )}
    </Cluster>
  )
}

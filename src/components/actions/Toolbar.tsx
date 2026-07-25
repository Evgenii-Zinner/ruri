import type { Child } from 'hono/jsx'
import { Cluster } from '../layout/Cluster'
import { Stack } from '../layout/Stack'
import { Text } from '../core/Text'
import { Badge } from '../feedback/Badge'
import { type ThemeVariant } from '../core/theme'

export interface ToolbarProps {
  children?: Child
  title?: string
  badge?: string
  badgeVariant?: ThemeVariant
  class?: string
  [key: string]: any
}

export function Toolbar({
  children,
  title,
  badge,
  badgeVariant = 'success',
  class: className = '',
  ...props
}: ToolbarProps) {
  return (
    <Stack 
      gap={4} 
      class={`p-5 border border-ruriPrimary/20 bg-ruriVoid/60 ${className}`.trim()} 
      {...props}
    >
      {(title || badge) && (
        <Cluster justify="between" class="border-b border-ruriPrimary/15 pb-2">
          {title && (
             <Text as="span" font="mono" size="xs" opacity={70}>
               {title}
             </Text>
          )}
          {badge && <Badge variant={badgeVariant}>{badge}</Badge>}
        </Cluster>
      )}
      <Cluster gap={3}>
        {children}
      </Cluster>
    </Stack>
  )
}

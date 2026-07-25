import type { Child } from 'hono/jsx'
import { Text } from '../core/Text'
import { Stack } from './Stack'

export interface SectionProps {
  children?: Child
  title?: string
  description?: string
  category?: string
  number?: string | number
  class?: string
  [key: string]: any
}

export function Section({
  children,
  title,
  description,
  category,
  number,
  class: className = '',
  ...props
}: SectionProps) {
  return (
    <Stack gap={6} class={className} {...props}>
      {(title || category || number) && (
        <Stack gap={2}>
          {(category || number) && (
            <Text
              as="h2"
              font="sans"
              weight="light"
              size="xs"
              variant="primary"
              opacity={80}
              transform="uppercase"
              tracking="widest"
              class="mb-2"
            >
              {number ? `${number}. ` : ''}
              {category || title}
            </Text>
          )}
          {title && !category && !number && (
             <Text
               as="h2"
               font="sans"
               weight="light"
               size="xs"
               variant="primary"
               opacity={80}
               transform="uppercase"
               tracking="widest"
               class="mb-2"
             >
               {title}
             </Text>
          )}
          {description && (
            <Text size="sm" opacity={80} class="leading-relaxed max-w-3xl">
              {description}
            </Text>
          )}
        </Stack>
      )}
      {children}
    </Stack>
  )
}

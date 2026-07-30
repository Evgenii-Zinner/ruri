import { Text } from '../core/Text'

export interface SectionHeaderProps {
  title: string
  subtitle?: string
  number?: string | number
  class?: string
  [key: string]: any
}

export function SectionHeader({
  title,
  subtitle,
  number,
  class: className = '',
  ...props
}: SectionHeaderProps) {
  return (
    <div class={`mb-6 ${className}`.trim()} {...props}>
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
        {title}
      </Text>
      {subtitle && (
        <Text size="sm" opacity={80}>
          {subtitle}
        </Text>
      )}
    </div>
  )
}

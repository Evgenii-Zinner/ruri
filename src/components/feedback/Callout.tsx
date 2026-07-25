import type { Child } from 'hono/jsx'
import { Text } from '../core/Text'
import { Stack } from '../layout/Stack'

export interface CalloutProps {
  children?: Child
  title?: string
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
  class?: string
  [key: string]: any
}

export function Callout({
  children,
  title,
  variant = 'primary',
  class: className = '',
  ...props
}: CalloutProps) {
  let borderClass = 'border-ruriPrimary/30'
  let bgClass = 'bg-ruriPrimary/5'
  let titleColor = 'text-ruriPrimary'
  let textColor = 'text-ruriPrimary/80'

  if (variant === 'success') {
    borderClass = 'border-ruriSuccess/30'
    bgClass = 'bg-ruriSuccess/5'
    titleColor = 'text-ruriSuccess'
    textColor = 'text-ruriSuccess' // matching hardcoded styles
  } else if (variant === 'warning') {
    borderClass = 'border-ruriWarning/30'
    bgClass = 'bg-ruriWarning/5'
    titleColor = 'text-ruriWarning'
    textColor = 'text-ruriWarning'
  } else if (variant === 'danger') {
    borderClass = 'border-ruriDanger/30'
    bgClass = 'bg-ruriDanger/5'
    titleColor = 'text-ruriDanger'
    textColor = 'text-ruriDanger'
  } else if (variant === 'info') {
    borderClass = 'border-ruriInfo/30'
    bgClass = 'bg-ruriInfo/5'
    titleColor = 'text-ruriInfo'
    textColor = 'text-ruriInfo/80'
  }

  const wrapperClass = `p-4 border ${borderClass} ${bgClass} rounded ${className}`.trim()

  return (
    <Stack gap={1} class={wrapperClass} {...props}>
      {title && (
        <Text as="span" font="mono" size="xs" transform="uppercase" class={titleColor}>
          {title}
        </Text>
      )}
      {children && (
        <Text class={`text-sm font-sans ${textColor}`}>
          {children}
        </Text>
      )}
    </Stack>
  )
}

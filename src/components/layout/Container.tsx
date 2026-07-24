import type { Child } from 'hono/jsx'

export interface ContainerProps {
  children?: Child
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  class?: string
  [key: string]: any
}

export function Container({
  children,
  size = 'lg',
  class: className = '',
  ...props
}: ContainerProps) {
  const sizeMap = {
    sm: 'max-w-[var(--ruri-container-sm)]',
    md: 'max-w-[var(--ruri-container-md)]',
    lg: 'max-w-[var(--ruri-container-lg)]',
    xl: 'max-w-[var(--ruri-container-xl)]',
    '2xl': 'max-w-[var(--ruri-container-2xl)]'
  }

  const sizeClass = sizeMap[size] || sizeMap.lg

  return (
    <div
      class={`w-full mx-auto px-4 sm:px-6 lg:px-8 ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}

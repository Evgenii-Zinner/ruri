import type { Child } from 'hono/jsx'
import { Panel, type PanelProps } from './Panel'

export interface BentoProps {
  cols?: 1 | 2 | 3 | 4 | 'auto-fit'
  gap?: 'sm' | 'md' | 'lg' | 'xl'
  children?: Child
  class?: string
  [key: string]: any
}

export function Bento({
  cols = 3,
  gap = 'md',
  children,
  class: className = '',
  ...props
}: BentoProps) {
  const gapMap = {
    sm: 'gap-3',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12'
  }

  const colsClass =
    cols === 'auto-fit'
      ? 'grid-cols-[repeat(auto-fit,minmax(280px,1fr))]'
      : cols === 1
      ? 'md:grid-cols-1'
      : cols === 2
      ? 'md:grid-cols-2'
      : cols === 3
      ? 'md:grid-cols-3'
      : 'md:grid-cols-4'

  const gapClass = gapMap[gap] || gapMap.md

  return (
    <div
      class={`ruri-bento-grid grid grid-cols-1 ${colsClass} ${gapClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}

export interface BentoItemProps extends PanelProps {
  children?: Child
  class?: string
}

export function BentoItem({
  children,
  class: className = '',
  title,
  status,
  shape,
  variant,
  headerRight,
  footer,
  noPadding,
  glow,
  ...props
}: BentoItemProps) {
  return (
    <div class={`ruri-bento-item h-full ${className}`.trim()} {...props}>
      <Panel
        title={title}
        status={status}
        shape={shape}
        variant={variant}
        headerRight={headerRight}
        footer={footer}
        noPadding={noPadding}
        glow={glow}
        class="h-full"
      >
        {children}
      </Panel>
    </div>
  )
}

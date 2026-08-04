import type { Child } from 'hono/jsx'
import { Panel } from './Panel'

export interface HeroProps {
  title: string | Child
  subtitle?: string | Child
  imageUrl?: string
  align?: 'center' | 'left' | 'right'
  shape?: 'sci-fi' | 'cyber' | 'rectangle'
  glow?: boolean
  actions?: Child
  children?: Child
  class?: string
  [key: string]: any
}

export function Hero({
  title,
  subtitle,
  imageUrl,
  align = 'center',
  shape = 'rectangle',
  glow = false,
  actions,
  children,
  class: className = '',
  ...props
}: HeroProps) {
  const alignClass =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
      ? 'text-right items-end'
      : 'text-center items-center'

  const contentAlignClass = align === 'left' ? 'mr-auto' : align === 'right' ? 'ml-auto' : 'mx-auto'

  const flexJustifyClass =
    align === 'left' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center'

  const glowClass = glow ? 'drop-shadow-[0_0_8px_rgba(var(--ruri-primary-rgb),0.6)]' : ''

  const content = (
    <div class={`relative z-10 w-full p-8 md:p-16 flex flex-col ${alignClass}`}>
      <h1
        class={`ruri-glow-text text-3xl md:text-5xl lg:text-[var(--ruri-text-4xl,3rem)] font-light tracking-widest uppercase font-sans mb-4 ${glowClass}`}
      >
        {title}
      </h1>

      {subtitle && (
        <p
          class={`text-sm md:text-base lg:text-lg opacity-80 leading-relaxed font-sans tracking-wide max-w-2xl ${contentAlignClass} mb-8`}
        >
          {subtitle}
        </p>
      )}

      {children && <div class="mb-8 w-full max-w-3xl">{children}</div>}

      {actions && <div class={`flex gap-4 w-full ${flexJustifyClass}`}>{actions}</div>}
    </div>
  )

  const bgImage = imageUrl ? (
    <div class="absolute inset-0 z-0 overflow-hidden rounded-inherit">
      <div
        class="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay transition-transform duration-700 hover:scale-105"
        style={`background-image: url('${imageUrl}');`}
      ></div>
      <div class="absolute inset-0 bg-gradient-to-b from-ruriVoid/20 via-ruriVoid/50 to-ruriVoid/90"></div>
    </div>
  ) : null

  const wrapperClass = `relative w-full overflow-hidden mb-8 md:mb-12 ${className}`.trim()

  if (shape !== 'rectangle' || glow) {
    // Map cyber to sci-fi as Panel supports sci-fi
    const panelShape = shape === 'cyber' ? 'sci-fi' : shape
    return (
      <Panel shape={panelShape} glow={glow} noPadding class={wrapperClass} {...props}>
        {bgImage}
        {content}
      </Panel>
    )
  }

  return (
    <section class={wrapperClass} {...props}>
      {bgImage}
      {content}
    </section>
  )
}

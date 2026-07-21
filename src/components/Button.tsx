import type { Child } from 'hono/jsx'
import { Corners } from './Corners'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface ButtonProps {
  children?: Child
  shape?: 'default' | 'stepped' | 'notch' | 'grate' | 'dots' | 'block' | 'cyber' | 'stripes' | 'side-bar'
  variant?: ThemeVariant
  class?: string
  jitter?: boolean
  type?: 'button' | 'submit' | 'reset'
  [key: string]: any
}

export function Button({
  children,
  shape = 'default',
  variant = 'default',
  class: className = '',
  jitter = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const vStyles = getVariantClasses(variant)

  const isCyber = shape === 'cyber'
  const isStripes = shape === 'stripes'
  const isSideBar = shape === 'side-bar'

  // Implement the 2-Layer Clip-Path Outline/Glow Trick
  if (isCyber || isStripes || isSideBar) {
    const styleClass = isCyber 
      ? 'ruri-style-cyber' 
      : isStripes 
      ? 'ruri-style-stripes' 
      : 'ruri-style-sidebar'

    const wrapperClass = `ruri-hud-btn-wrapper ${styleClass} ${vStyles.textClass} ${className}`.trim()

    return (
      <div class={wrapperClass}>
        <button type={type} class="ruri-hud-btn" {...props}>
          <span class="ruri-hud-btn-content">
            {isCyber && <span class="hud-dots" />}
            {isStripes && <span class="hud-stripes" />}
            {isSideBar && <span class="hud-side-bar" />}
            <span class="relative z-10">{children}</span>
          </span>
        </button>
      </div>
    )
  }

  // Fallback standard buttons
  const isStepped = shape === 'stepped'
  const isNotch = shape === 'notch'
  const isGrate = shape === 'grate'
  const isDots = shape === 'dots'
  const isBlock = shape === 'block'

  const shapeClass = isStepped ? 'ruri-btn-stepped' : ''
  const buttonClass = `ruri-button group ${vStyles.textClass} ${shapeClass} ${jitter ? 'jitter' : ''} ${className}`.trim()

  return (
    <button type={type} class={buttonClass} {...props}>
      {shape === 'default' && <Corners variant="button" />}
      {isBlock && <span class="absolute left-0 top-[15%] bottom-[15%] w-[3px] bg-current opacity-80 group-hover:opacity-100 transition-opacity" />}
      {isNotch && (
        <>
          <span class="absolute -top-[1px] left-[16px] w-[14px] h-[2px] bg-current opacity-70 group-hover:opacity-100 transition-opacity" />
          <span class="absolute -bottom-[1px] right-[16px] w-[14px] h-[2px] bg-current opacity-70 group-hover:opacity-100 transition-opacity" />
        </>
      )}
      {isGrate && (
        <div class="absolute bottom-[2px] right-[8px] flex gap-[2px] pointer-events-none opacity-60 group-hover:opacity-90 transition-opacity">
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
        </div>
      )}
      {isDots && (
        <div class="absolute bottom-[3px] left-[10px] flex gap-[3px] pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity">
          <span class="w-[2.5px] h-[2.5px] rounded-full bg-current" />
          <span class="w-[2.5px] h-[2.5px] rounded-full bg-current opacity-60" />
          <span class="w-[2.5px] h-[2.5px] rounded-full bg-current opacity-30" />
        </div>
      )}
      <span class="ruri-btn-label">{children}</span>
    </button>
  )
}

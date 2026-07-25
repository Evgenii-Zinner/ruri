import type { JSX } from 'hono/jsx'

export interface SliderProps extends JSX.HTMLAttributes {
  min?: number | string
  max?: number | string
  step?: number | string
  value?: number | string
  disabled?: boolean
  name?: string
  id?: string
  class?: string
}

export function Slider({
  min = 0,
  max = 100,
  step = 1,
  value,
  disabled = false,
  name,
  id,
  class: className = '',
  ...props
}: SliderProps) {
  // Since we use zero-JS, styling the actual thumb position needs dynamic tracking which we can't easily do in server-side JSX for a raw range input pseudo-element.
  // Instead, we create a stylized track and use a native <input type="range"> over it with custom CSS.
  // To keep it simple and perfectly aligned with UnoCSS/Hono without external CSS dependencies, we use inline styles for the slider thumb and track.

  return (
    <div
      class={`relative flex items-center w-full h-8 group ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`.trim()}
    >
      {/* Decorative Track Background */}
      <div class="absolute inset-0 top-1/2 -translate-y-1/2 h-[2px] w-full bg-ruriPrimary/20"></div>

      {/* Decorative Track Notches (Simulation) */}
      <div class="absolute inset-0 top-1/2 -translate-y-1/2 h-[6px] w-full flex justify-between px-1 pointer-events-none">
        <div class="w-[1px] h-full bg-ruriPrimary/40"></div>
        <div class="w-[1px] h-full bg-ruriPrimary/40"></div>
        <div class="w-[1px] h-full bg-ruriPrimary/40"></div>
        <div class="w-[1px] h-full bg-ruriPrimary/40"></div>
        <div class="w-[1px] h-full bg-ruriPrimary/40"></div>
      </div>

      {/* Actual Range Input */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        name={name}
        id={id}
        class="ruri-slider-input relative z-10 w-full h-full"
        {...props}
      />
    </div>
  )
}

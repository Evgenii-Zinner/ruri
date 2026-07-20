export interface RuriSliderProps {
  min?: number | string
  max?: number | string
  step?: number | string
  value?: number | string
  disabled?: boolean
  name?: string
  id?: string
  class?: string
  [key: string]: any
}

export function RuriSlider({
  min = 0,
  max = 100,
  step = 1,
  value,
  disabled = false,
  name,
  id,
  class: className = '',
  ...props
}: RuriSliderProps) {
  // Since we use zero-JS, styling the actual thumb position needs dynamic tracking which we can't easily do in server-side JSX for a raw range input pseudo-element.
  // Instead, we create a stylized track and use a native <input type="range"> over it with custom CSS.
  // To keep it simple and perfectly aligned with UnoCSS/Hono without external CSS dependencies, we use inline styles for the slider thumb and track.

  return (
    <div class={`relative flex items-center w-full h-8 group ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`.trim()}>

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
      {/* We use a custom class 'ruri-range-input' that we could define in CSS, but here we inline the webkit/moz overrides to stay within the component as much as possible, or rely on a wrapper.
          Given we can't inject global CSS directly from this file easily, we use appearance-none and some clever styling. */}
      <style>{`
        .ruri-slider-input {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          cursor: pointer;
        }
        .ruri-slider-input:focus {
          outline: none;
        }
        /* Webkit Thumb */
        .ruri-slider-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          margin-top: -6px; /* Centers thumb on the track */
          background-color: rgb(var(--ruri-primary-rgb));
          height: 16px;
          width: 8px;
          border: 1px solid rgba(255, 255, 255, 0.8);
          box-shadow: 0 0 8px rgba(var(--ruri-primary-rgb), 0.8);
          border-radius: 0;
          cursor: pointer;
        }
        /* Moz Thumb */
        .ruri-slider-input::-moz-range-thumb {
          background-color: rgb(var(--ruri-primary-rgb));
          height: 16px;
          width: 8px;
          border: 1px solid rgba(255, 255, 255, 0.8);
          box-shadow: 0 0 8px rgba(var(--ruri-primary-rgb), 0.8);
          border-radius: 0;
          cursor: pointer;
        }
        /* Webkit Track */
        .ruri-slider-input::-webkit-slider-runnable-track {
          width: 100%;
          height: 2px;
          cursor: pointer;
          background: transparent;
        }
        /* Moz Track */
        .ruri-slider-input::-moz-range-track {
          width: 100%;
          height: 2px;
          cursor: pointer;
          background: transparent;
        }
      `}</style>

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

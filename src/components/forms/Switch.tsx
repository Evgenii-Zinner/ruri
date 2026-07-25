import type { Child, JSX } from 'hono/jsx'

export interface SwitchProps extends JSX.HTMLAttributes {
  checked?: boolean
  disabled?: boolean
  label?: Child
  name?: string
  value?: string
  id?: string
  class?: string
}

export function Switch({
  checked = false,
  disabled = false,
  label,
  name,
  value,
  id,
  class: className = '',
  ...props
}: SwitchProps) {
  return (
    <label
      class={`relative inline-flex items-center gap-3 cursor-pointer group ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`.trim()}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        name={name}
        value={value}
        id={id}
        class="peer sr-only"
        {...props}
      />

      {/* Switch Track Outlines - Sibling of peer input */}
      <div class="relative w-[33px] h-[20px] text-ruriPrimary pointer-events-none">
        <svg
          class="w-full h-full text-current"
          viewBox="0 0 33 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
        >
          {/* Left Hexagon Outline */}
          <svg
            x="0"
            y="0"
            width="20.8"
            height="20"
            viewBox="0 0 1000 866"
            preserveAspectRatio="none"
          >
            <use
              href="#ruri-hex-symbol"
              fill="var(--ruri-bg-surface)"
              stroke="currentColor"
              stroke-width="60"
              class="opacity-40 group-hover:opacity-60 transition-opacity"
            />
          </svg>

          {/* Right Hexagon Outline */}
          <svg
            x="12"
            y="0"
            width="20.8"
            height="20"
            viewBox="0 0 1000 866"
            preserveAspectRatio="none"
          >
            <use
              href="#ruri-hex-symbol"
              fill="var(--ruri-bg-surface)"
              stroke="currentColor"
              stroke-width="60"
              class="opacity-40 group-hover:opacity-60 transition-opacity"
            />
          </svg>
        </svg>
      </div>

      {/* Sliding Solid Hexagon Thumb - Sibling of peer input */}
      <div
        class="absolute left-0 w-[20.8px] h-[20px] transition-transform duration-300 transform translate-x-0 peer-checked:translate-x-[12px] text-ruriPrimary pointer-events-none"
        style={{ filter: 'drop-shadow(0 0 3px currentColor)' }}
      >
        <svg viewBox="0 0 1000 866" class="w-full h-full" fill="currentColor">
          <use href="#ruri-hex-symbol" />
        </svg>
      </div>

      {label && (
        <span class="font-mono text-sm tracking-wider text-ruriOnSurfaceMuted group-hover:text-ruriPrimary peer-checked:text-ruriPrimary transition-colors">
          {label}
        </span>
      )}
    </label>
  )
}

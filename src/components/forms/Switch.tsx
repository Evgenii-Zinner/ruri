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
      class={`relative inline-flex items-center gap-3 cursor-pointer group ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`.trim()}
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
          <polygon
            points="5.2,1 15.6,1 20.8,10 15.6,19 5.2,19 0,10"
            class="opacity-40 group-hover:opacity-60 transition-opacity"
            fill="var(--ruri-bg-surface)"
          />

          {/* Right Hexagon Outline */}
          <polygon
            points="17.2,1 27.6,1 32.8,10 27.6,19 17.2,19 12,10"
            class="opacity-40 group-hover:opacity-60 transition-opacity"
            fill="var(--ruri-bg-surface)"
          />
        </svg>
      </div>

      {/* Sliding Solid Hexagon Thumb - Sibling of peer input */}
      <div
        class="absolute left-0 w-[20.8px] h-[20px] transition-transform duration-300 transform translate-x-0 peer-checked:translate-x-[12px] text-ruriPrimary pointer-events-none"
        style={{ filter: 'drop-shadow(0 0 3px currentColor)' }}
      >
        <svg viewBox="0 0 20.8 20" class="w-full h-full" fill="currentColor">
          <polygon points="5.2,1 15.6,1 20.8,10 15.6,19 5.2,19 0,10" />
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

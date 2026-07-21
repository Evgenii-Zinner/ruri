import type { Child } from 'hono/jsx'

export interface CheckboxProps {
  checked?: boolean
  disabled?: boolean
  label?: Child
  name?: string
  value?: string
  id?: string
  class?: string
  [key: string]: any
}

export function Checkbox({
  checked = false,
  disabled = false,
  label,
  name,
  value,
  id,
  class: className = '',
  ...props
}: CheckboxProps) {
  return (
    <label class={`relative inline-flex items-center gap-3 cursor-pointer group ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`.trim()}>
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

      {/* Checkbox Box */}
      <div
        class="relative flex items-center justify-center w-[22px] h-[22px] transition-colors duration-200"
      >
        {/* Hexagon Outline */}
        <svg
          class="absolute inset-0 w-full h-full text-ruriPrimary/40 group-hover:text-ruriPrimary peer-checked:text-ruriPrimary transition-colors duration-200 drop-shadow-[0_0_2px_rgba(var(--ruri-primary-rgb),0.3)]"
          viewBox="0 0 24 24"
          fill="rgba(2, 6, 12, 0.6)"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <polygon points="12,1 23,7 23,17 12,23 1,17 1,7" />
        </svg>

        {/* Hexagon Fill (when checked) */}
        <svg
          class="absolute inset-[2px] w-[calc(100%-4px)] h-[calc(100%-4px)] text-ruriPrimary/15 opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <polygon points="12,1 23,7 23,17 12,23 1,17 1,7" />
        </svg>

        {/* The Crosshair (visible when checked) */}
        <div class="absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity duration-200 text-ruriPrimary"
             style={{ filter: 'drop-shadow(0 0 4px rgba(var(--ruri-primary-rgb), 0.8))' }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 2V10M2 6H10" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </div>
      </div>

      {label && (
        <span class="font-mono text-sm tracking-wider text-white/80 group-hover:text-ruriPrimary peer-checked:text-ruriPrimary transition-colors">
          {label}
        </span>
      )}
    </label>
  )
}

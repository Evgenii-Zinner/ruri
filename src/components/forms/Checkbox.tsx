import type { Child, JSX } from 'hono/jsx'

export interface CheckboxProps extends JSX.HTMLAttributes {
  checked?: boolean
  disabled?: boolean
  label?: Child
  name?: string
  value?: string
  id?: string
  class?: string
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

      {/* Checkbox Outline Sibling */}
      <div class="relative w-[22px] h-[19px] text-ruriPrimary/40 group-hover:text-ruriPrimary peer-checked:text-ruriPrimary transition-colors duration-200">
        <svg
          class="absolute inset-0 w-full h-full text-current"
          viewBox="0 0 22 19"
          fill="var(--ruri-bg-surface)"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <polygon points="5.5,0.75 16.5,0.75 21.25,9.5 16.5,18.25 5.5,18.25 0.75,9.5" />
        </svg>
      </div>

      {/* Hexagon Fill Sibling (visible when checked) */}
      <svg
        class="absolute left-0 w-[22px] h-[19px] p-[2px] text-ruriPrimary/15 opacity-0 peer-checked:opacity-100 transition-opacity duration-200 pointer-events-none"
        viewBox="0 0 22 19"
        fill="currentColor"
      >
        <polygon points="5.5,0.75 16.5,0.75 21.25,9.5 16.5,18.25 5.5,18.25 0.75,9.5" />
      </svg>

      {/* Crosshair Sibling (visible when checked) */}
      <div
        class="absolute left-0 w-[22px] h-[22px] flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity duration-200 text-ruriPrimary pointer-events-none"
        style={{ filter: 'drop-shadow(0 0 3px currentColor)' }}
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6 2V10M2 6H10" stroke="currentColor" stroke-width="1.5" />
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

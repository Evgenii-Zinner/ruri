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

      {/* Icon Container */}
      <div class="relative w-[24px] h-[21px] shrink-0 peer-checked:[&_.check-border]:bg-ruriPrimary peer-checked:[&_.check-border]:drop-shadow-[0_0_4px_currentColor] peer-checked:[&_.check-indicator]:opacity-100">
        
        {/* 1. Outer Hexagon (Border Base) */}
        <div
          class="check-border absolute inset-0 bg-ruriPrimary/40 group-hover:bg-ruriPrimary transition-all duration-200"
          style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
        />

        {/* 2. Inner Hexagon (Hollow Space) */}
        <div
          class="absolute top-[1.5px] bottom-[1.5px] left-[1.5px] right-[1.5px] bg-[var(--ruri-bg-surface)] pointer-events-none"
          style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
        />

        {/* 3. Check Indicator (Smaller Solid Inner Hexagon) */}
        <div
          class="check-indicator absolute top-[5px] bottom-[5px] left-[5px] right-[5px] bg-ruriPrimary opacity-0 transition-all duration-200 pointer-events-none"
          style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
        />
      </div>

      {label && (
        <span class="font-mono text-sm tracking-wider text-ruriOnSurfaceMuted group-hover:text-ruriPrimary peer-checked:text-ruriPrimary transition-colors">
          {label}
        </span>
      )}
    </label>
  )
}

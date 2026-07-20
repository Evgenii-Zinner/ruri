import type { Child } from 'hono/jsx'

export interface RuriCheckboxProps {
  checked?: boolean
  disabled?: boolean
  label?: Child
  name?: string
  value?: string
  id?: string
  class?: string
  [key: string]: any
}

export function RuriCheckbox({
  checked = false,
  disabled = false,
  label,
  name,
  value,
  id,
  class: className = '',
  ...props
}: RuriCheckboxProps) {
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
        class="relative flex items-center justify-center w-5 h-5 transition-colors duration-200"
        style={{
          border: '1px solid rgba(var(--ruri-primary-rgb), 0.4)',
          backgroundColor: 'rgba(2, 6, 12, 0.6)'
        }}
      >

        {/* Interactive Border Override (via a pseudo element or extra div to handle peer-checked nicely without JS) */}
        <div class="absolute inset-0 border border-transparent peer-checked:border-ruriPrimary group-hover:border-ruriPrimary transition-colors duration-200"></div>

        {/* Notches / Corner Accents */}
        <span class="absolute -top-[1px] -left-[1px] w-[3px] h-[3px] border-t border-l border-ruriPrimary"></span>
        <span class="absolute -top-[1px] -right-[1px] w-[3px] h-[3px] border-t border-r border-ruriPrimary"></span>
        <span class="absolute -bottom-[1px] -left-[1px] w-[3px] h-[3px] border-b border-l border-ruriPrimary"></span>
        <span class="absolute -bottom-[1px] -right-[1px] w-[3px] h-[3px] border-b border-r border-ruriPrimary"></span>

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

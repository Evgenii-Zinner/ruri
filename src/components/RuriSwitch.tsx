import type { Child } from 'hono/jsx'

export interface RuriSwitchProps {
  checked?: boolean
  disabled?: boolean
  label?: Child
  name?: string
  value?: string
  id?: string
  class?: string
  [key: string]: any
}

export function RuriSwitch({
  checked = false,
  disabled = false,
  label,
  name,
  value,
  id,
  class: className = '',
  ...props
}: RuriSwitchProps) {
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

      {/* Switch Track */}
      <div
        class="relative flex items-center w-12 h-6 transition-colors duration-300"
        style={{
          border: '1px solid rgba(var(--ruri-primary-rgb), 0.4)',
          backgroundColor: 'rgba(2, 6, 12, 0.6)'
        }}
      >
        {/* Track border override on checked/hover */}
        <div class="absolute inset-0 border border-transparent peer-checked:border-ruriPrimary group-hover:border-ruriPrimary transition-colors duration-300"></div>

        {/* Notches / Corner Accents */}
        <span class="absolute -top-[1px] -left-[1px] w-[3px] h-[3px] border-t border-l border-ruriPrimary"></span>
        <span class="absolute -top-[1px] -right-[1px] w-[3px] h-[3px] border-t border-r border-ruriPrimary"></span>
        <span class="absolute -bottom-[1px] -left-[1px] w-[3px] h-[3px] border-b border-l border-ruriPrimary"></span>
        <span class="absolute -bottom-[1px] -right-[1px] w-[3px] h-[3px] border-b border-r border-ruriPrimary"></span>

        {/* Toggle Indicator Background (glowing when active) */}
        <div class="absolute left-0 w-1/2 h-full bg-ruriPrimary/10 opacity-0 peer-checked:opacity-100 peer-checked:translate-x-full transition-all duration-300"></div>

        {/* Toggle Thumb / Handle */}
        <div class="absolute left-1 w-4 h-4 bg-ruriPrimary/60 peer-checked:bg-ruriPrimary transition-all duration-300 transform peer-checked:translate-x-[24px]"
             style={{ filter: 'drop-shadow(0 0 2px rgba(var(--ruri-primary-rgb), 0.6))' }}>
           {/* Decorative center line on thumb */}
           <div class="absolute inset-0 m-auto w-[2px] h-2 bg-black/50"></div>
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

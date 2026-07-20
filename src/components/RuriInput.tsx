export interface RuriInputProps {
  class?: string
  value?: string
  onChange?: any
  placeholder?: string
  type?: string
  disabled?: boolean
  name?: string
  prefix?: string
  [key: string]: any
}

export function RuriInput({
  class: className = '',
  type = 'text',
  prefix = '>',
  ...props
}: RuriInputProps) {
  const containerClass = `relative flex items-center bg-ruriVoid border border-ruriPrimary/30 px-3 py-2 transition-all duration-300 focus-within:border-ruriPrimary focus-within:shadow-[0_0_10px_rgba(var(--ruri-light-primary-rgb),0.5)] font-mono text-sm text-ruriPrimary ${className}`.trim()

  return (
    <div class={containerClass}>
      {/* Optional decorative prefix */}
      {prefix && (
        <span class="mr-2 text-ruriPrimary/70 select-none" aria-hidden="true">
          {prefix}
        </span>
      )}
      <input
        type={type}
        class="flex-1 bg-transparent border-none outline-none text-ruriPrimary placeholder-ruriPrimary/40 focus:ring-0 w-full"
        {...props}
      />
    </div>
  )
}

export interface RuriTextareaProps {
  class?: string
  value?: string
  onChange?: any
  placeholder?: string
  disabled?: boolean
  rows?: number
  name?: string
  [key: string]: any
}

export function RuriTextarea({
  class: className = '',
  rows = 4,
  ...props
}: RuriTextareaProps) {
  const containerClass = `relative flex bg-ruriVoid border border-ruriPrimary/30 p-3 transition-all duration-300 focus-within:border-ruriPrimary focus-within:shadow-[0_0_10px_rgba(var(--ruri-light-primary-rgb),0.5)] font-mono text-sm text-ruriPrimary ${className}`.trim()

  return (
    <div class={containerClass}>
      <textarea
        rows={rows}
        class="flex-1 bg-transparent border-none outline-none text-ruriPrimary placeholder-ruriPrimary/40 focus:ring-0 w-full resize-y min-h-[80px]"
        {...props}
      ></textarea>
    </div>
  )
}

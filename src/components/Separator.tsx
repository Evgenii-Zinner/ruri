export interface SeparatorProps {
  label?: string
  variant?: 'default' | 'notched' | 'dashed' | 'hex'
  class?: string
  [key: string]: any
}

export function Separator({
  label,
  variant = 'default',
  class: className = '',
  ...props
}: SeparatorProps) {
  return (
    <div class={`flex items-center w-full py-4 ${className}`.trim()} {...props}>
      {variant === 'default' && (
        <>
          <div class="flex-grow border-t border-ruriPrimary/30"></div>
          {label && (
            <span class="mx-4 text-xs font-mono tracking-widest uppercase text-ruriPrimary/60">
              {label}
            </span>
          )}
          {label && <div class="flex-grow border-t border-ruriPrimary/30"></div>}
        </>
      )}

      {variant === 'dashed' && (
        <>
          <div class="flex-grow border-t border-dashed border-ruriPrimary/30"></div>
          {label && (
            <span class="mx-4 text-xs font-mono tracking-widest uppercase text-ruriPrimary/60">
              {label}
            </span>
          )}
          {label && <div class="flex-grow border-t border-dashed border-ruriPrimary/30"></div>}
        </>
      )}

      {variant === 'notched' && (
        <>
          <div class="flex-grow border-t border-ruriPrimary/50"></div>
          {label ? (
            <span class="mx-4 text-xs font-mono tracking-widest uppercase text-ruriPrimary font-bold relative before:content-['['] after:content-[']'] before:text-ruriPrimary/50 after:text-ruriPrimary/50 before:mr-1 after:ml-1">
              {label}
            </span>
          ) : (
            <div class="w-8 h-1 bg-ruriPrimary/50 mx-2 skew-x-[45deg]"></div>
          )}
          <div class="flex-grow border-t border-ruriPrimary/50"></div>
        </>
      )}

      {variant === 'hex' && (
        <>
          <div class="flex-grow border-t border-ruriPrimary/30"></div>
          <svg class="mx-4 text-ruriPrimary/60 w-3 h-3 flex-shrink-0" viewBox="0 0 20 22" fill="currentColor">
            <polygon points="10,0 20,5.5 20,16.5 10,22 0,16.5 0,5.5" />
          </svg>
          {label && (
            <span class="mr-4 text-xs font-mono tracking-widest uppercase text-ruriPrimary/60">
              {label}
            </span>
          )}
          {label && (
            <svg class="mr-4 text-ruriPrimary/60 w-3 h-3 flex-shrink-0" viewBox="0 0 20 22" fill="currentColor">
              <polygon points="10,0 20,5.5 20,16.5 10,22 0,16.5 0,5.5" />
            </svg>
          )}
          <div class="flex-grow border-t border-ruriPrimary/30"></div>
        </>
      )}
    </div>
  )
}

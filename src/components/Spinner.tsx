export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  class?: string
  [key: string]: any
}

export function Spinner({ size = 'md', class: className = '', ...props }: SpinnerProps) {
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  }
  const containerSize = sizeMap[size]

  return (
    <div class={`relative inline-flex items-center justify-center ${containerSize} ${className}`.trim()} {...props}>
      <svg
        class="w-full h-full text-ruriPrimary drop-shadow-[0_0_2px_rgba(var(--ruri-primary-rgb),0.8)]"
        viewBox="0 0 100 100"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="2"
      >
        {/* Center hole, ring of 6 hexes. Each hex gets a different animation delay. */}
        {/* Hex shape: M 0 -10 L 8.66 -5 L 8.66 5 L 0 10 L -8.66 5 L -8.66 -5 Z */}
        <g transform="translate(50, 50)">
          {/* Top */}
          <path d="M 0 -35 L 10 -30 L 10 -20 L 0 -15 L -10 -20 L -10 -30 Z" class="ruri-spinner-cell" style={{ animationDelay: '0s' }} />
          {/* Top Right */}
          <path d="M 21.65 -22.5 L 31.65 -17.5 L 31.65 -7.5 L 21.65 -2.5 L 11.65 -7.5 L 11.65 -17.5 Z" class="ruri-spinner-cell" style={{ animationDelay: '0.15s' }} />
          {/* Bottom Right */}
          <path d="M 21.65 2.5 L 31.65 7.5 L 31.65 17.5 L 21.65 22.5 L 11.65 17.5 L 11.65 7.5 Z" class="ruri-spinner-cell" style={{ animationDelay: '0.3s' }} />
          {/* Bottom */}
          <path d="M 0 15 L 10 20 L 10 30 L 0 35 L -10 30 L -10 20 Z" class="ruri-spinner-cell" style={{ animationDelay: '0.45s' }} />
          {/* Bottom Left */}
          <path d="M -21.65 2.5 L -11.65 7.5 L -11.65 17.5 L -21.65 22.5 L -31.65 17.5 L -31.65 7.5 Z" class="ruri-spinner-cell" style={{ animationDelay: '0.6s' }} />
          {/* Top Left */}
          <path d="M -21.65 -22.5 L -11.65 -17.5 L -11.65 -7.5 L -21.65 -2.5 L -31.65 -7.5 L -31.65 -17.5 Z" class="ruri-spinner-cell" style={{ animationDelay: '0.75s' }} />
        </g>
      </svg>
    </div>
  )
}

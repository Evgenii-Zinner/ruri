export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'hex' | 'pulse' | 'orbit'
  label?: string
  class?: string
  [key: string]: any
}

export function Spinner({
  size = 'md',
  variant = 'default',
  label,
  class: className = '',
  ...props
}: SpinnerProps) {
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }
  const containerSize = sizeMap[size]

  return (
    <div
      class={`inline-flex flex-col items-center justify-center gap-2 ${className}`.trim()}
      {...props}
    >
      <div class={`relative flex items-center justify-center ${containerSize}`}>
        {/* Default Variant: Non-rotating flat hex with overlapping segment lighting */}
        {variant === 'default' && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            {/* Background static hex track */}
            <use
              href="#ruri-hex-symbol"
              x="1.5"
              y="1.5"
              width="37"
              height="32.04"
              fill="none"
              stroke="currentColor"
              stroke-opacity="0.15"
              stroke-width="45"
              preserveAspectRatio="none"
            />

            {/* 6 Overlapping Light Sweep Segments (Clockwise) */}
            <line
              x1="10"
              y1="1.5"
              x2="30"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0s' }}
            />
            <line
              x1="30"
              y1="1.5"
              x2="38.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.15s' }}
            />
            <line
              x1="38.5"
              y1="17.5"
              x2="30"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.30s' }}
            />
            <line
              x1="30"
              y1="33.5"
              x2="10"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.45s' }}
            />
            <line
              x1="10"
              y1="33.5"
              x2="1.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.60s' }}
            />
            <line
              x1="1.5"
              y1="17.5"
              x2="10"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.75s' }}
            />

            {/* Centered core hex */}
            <use
              href="#ruri-hex-symbol"
              x="12"
              y="10.59"
              width="16"
              height="13.86"
              fill="currentColor"
              fill-opacity="0.2"
              stroke="currentColor"
              stroke-opacity="0.4"
              stroke-width="40"
              preserveAspectRatio="none"
            />
          </svg>
        )}

        {/* Hex Variant: Counter-directional segment light sweep (Outer CW, Inner CCW) */}
        {variant === 'hex' && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            {/* Outer static hex track */}
            <use
              href="#ruri-hex-symbol"
              x="1.5"
              y="1.5"
              width="37"
              height="32.04"
              fill="none"
              stroke="currentColor"
              stroke-opacity="0.15"
              stroke-width="45"
              preserveAspectRatio="none"
            />
            {/* Inner static hex track */}
            <use
              href="#ruri-hex-symbol"
              x="8.9"
              y="7.9"
              width="22.2"
              height="19.2"
              fill="none"
              stroke="currentColor"
              stroke-opacity="0.15"
              stroke-width="45"
              preserveAspectRatio="none"
            />

            {/* Outer Ring Segments (Clockwise sweep) */}
            <line
              x1="10"
              y1="1.5"
              x2="30"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0s' }}
            />
            <line
              x1="30"
              y1="1.5"
              x2="38.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.15s' }}
            />
            <line
              x1="38.5"
              y1="17.5"
              x2="30"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.30s' }}
            />
            <line
              x1="30"
              y1="33.5"
              x2="10"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.45s' }}
            />
            <line
              x1="10"
              y1="33.5"
              x2="1.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.60s' }}
            />
            <line
              x1="1.5"
              y1="17.5"
              x2="10"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.75s' }}
            />

            {/* Inner Ring Segments (Counter-Clockwise sweep) */}
            <line
              x1="14"
              y1="7.9"
              x2="8.9"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0s' }}
            />
            <line
              x1="8.9"
              y1="17.5"
              x2="14"
              y2="27.1"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.15s' }}
            />
            <line
              x1="14"
              y1="27.1"
              x2="26"
              y2="27.1"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.30s' }}
            />
            <line
              x1="26"
              y1="27.1"
              x2="31.1"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.45s' }}
            />
            <line
              x1="31.1"
              y1="17.5"
              x2="26"
              y2="7.9"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.60s' }}
            />
            <line
              x1="26"
              y1="7.9"
              x2="14"
              y2="7.9"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: '0.75s' }}
            />
          </svg>
        )}

        {/* Pulse Variant: Flat hex core pulse */}
        {variant === 'pulse' && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            <use
              href="#ruri-hex-symbol"
              x="1.5"
              y="1.5"
              width="37"
              height="32.04"
              fill="none"
              stroke="currentColor"
              stroke-width="50"
              class="ruri-spinner-pulse"
              preserveAspectRatio="none"
            />
            {/* Centered core pulse hex */}
            <g transform="translate(20, 17.52)">
              <g class="ruri-spinner-pulse-core">
                <use
                  href="#ruri-hex-symbol"
                  x="-8"
                  y="-6.93"
                  width="16"
                  height="13.86"
                  fill="currentColor"
                  preserveAspectRatio="none"
                />
              </g>
            </g>
          </svg>
        )}

        {/* Orbit Variant: 6 Inner Flat-Top Hex Nodes (1 -> 2 -> 3 -> 4 -> 5 -> 6 clockwise) */}
        {variant === 'orbit' && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            {/* Outer perimeter flat-top hex frame */}
            <use
              href="#ruri-hex-symbol"
              x="1.5"
              y="1.5"
              width="37"
              height="32.04"
              fill="none"
              stroke="currentColor"
              stroke-opacity="0.35"
              stroke-width="50"
              preserveAspectRatio="none"
            />

            {/* Inner Hex Node 1 (Top-Right) */}
            <use
              href="#ruri-hex-symbol"
              x="22"
              y="7.35"
              width="5"
              height="4.33"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: '0s' }}
            />
            {/* Inner Hex Node 2 (Right) */}
            <use
              href="#ruri-hex-symbol"
              x="27"
              y="15.35"
              width="5"
              height="4.33"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: '0.15s' }}
            />
            {/* Inner Hex Node 3 (Bottom-Right) */}
            <use
              href="#ruri-hex-symbol"
              x="22"
              y="23.35"
              width="5"
              height="4.33"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: '0.30s' }}
            />
            {/* Inner Hex Node 4 (Bottom-Left) */}
            <use
              href="#ruri-hex-symbol"
              x="13"
              y="23.35"
              width="5"
              height="4.33"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: '0.45s' }}
            />
            {/* Inner Hex Node 5 (Left) */}
            <use
              href="#ruri-hex-symbol"
              x="8"
              y="15.35"
              width="5"
              height="4.33"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: '0.60s' }}
            />
            {/* Inner Hex Node 6 (Top-Left) */}
            <use
              href="#ruri-hex-symbol"
              x="13"
              y="7.35"
              width="5"
              height="4.33"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: '0.75s' }}
            />
          </svg>
        )}
      </div>

      {label && (
        <span class="font-mono text-xs tracking-widest text-current uppercase animate-pulse">
          {label}
        </span>
      )}
    </div>
  )
}

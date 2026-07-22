export interface SpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "hex" | "pulse" | "orbit";
  label?: string;
  class?: string;
  [key: string]: any;
}

export function Spinner({
  size = "md",
  variant = "default",
  label,
  class: className = "",
  ...props
}: SpinnerProps) {
  const sizeMap = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };
  const containerSize = sizeMap[size];

  return (
    <div
      class={`inline-flex flex-col items-center justify-center gap-2 ${className}`.trim()}
      {...props}
    >
      <div class={`relative flex items-center justify-center ${containerSize}`}>
        {/* Default Variant: Non-rotating flat hex with overlapping segment lighting */}
        {variant === "default" && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            {/* Background static hex track */}
            <polygon
              points="10,1.5 30,1.5 38.5,17.5 30,33.5 10,33.5 1.5,17.5"
              stroke="currentColor"
              stroke-opacity="0.15"
              stroke-width="1.5"
            />

            {/* 6 Overlapping Light Sweep Segments (Clockwise) */}
            <line
              x1="10"
              y1="1.5"
              x2="30"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0s" }}
            />
            <line
              x1="30"
              y1="1.5"
              x2="38.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.15s" }}
            />
            <line
              x1="38.5"
              y1="17.5"
              x2="30"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.30s" }}
            />
            <line
              x1="30"
              y1="33.5"
              x2="10"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.45s" }}
            />
            <line
              x1="10"
              y1="33.5"
              x2="1.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.60s" }}
            />
            <line
              x1="1.5"
              y1="17.5"
              x2="10"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.75s" }}
            />

            {/* Centered core hex */}
            <g transform="translate(20, 17.5)">
              <polygon
                points="-4,-7.5 4,-7.5 8,0 4,7.5 -4,7.5 -8,0"
                fill="currentColor"
                fill-opacity="0.2"
                stroke="currentColor"
                stroke-opacity="0.4"
                stroke-width="1"
              />
            </g>
          </svg>
        )}

        {/* Hex Variant: Counter-directional segment light sweep (Outer CW, Inner CCW) */}
        {variant === "hex" && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            {/* Outer static hex track */}
            <polygon
              points="10,1.5 30,1.5 38.5,17.5 30,33.5 10,33.5 1.5,17.5"
              stroke="currentColor"
              stroke-opacity="0.15"
              stroke-width="1.5"
            />
            {/* Inner static hex track */}
            <polygon
              points="14,7.9 26,7.9 31.1,17.5 26,27.1 14,27.1 8.9,17.5"
              stroke="currentColor"
              stroke-opacity="0.15"
              stroke-width="1.5"
            />

            {/* Outer Ring Segments (Clockwise sweep) */}
            <line
              x1="10"
              y1="1.5"
              x2="30"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0s" }}
            />
            <line
              x1="30"
              y1="1.5"
              x2="38.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.15s" }}
            />
            <line
              x1="38.5"
              y1="17.5"
              x2="30"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.30s" }}
            />
            <line
              x1="30"
              y1="33.5"
              x2="10"
              y2="33.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.45s" }}
            />
            <line
              x1="10"
              y1="33.5"
              x2="1.5"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.60s" }}
            />
            <line
              x1="1.5"
              y1="17.5"
              x2="10"
              y2="1.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.75s" }}
            />

            {/* Inner Ring Segments (Counter-Clockwise sweep) */}
            <line
              x1="14"
              y1="7.9"
              x2="8.9"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0s" }}
            />
            <line
              x1="8.9"
              y1="17.5"
              x2="14"
              y2="27.1"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.15s" }}
            />
            <line
              x1="14"
              y1="27.1"
              x2="26"
              y2="27.1"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.30s" }}
            />
            <line
              x1="26"
              y1="27.1"
              x2="31.1"
              y2="17.5"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.45s" }}
            />
            <line
              x1="31.1"
              y1="17.5"
              x2="26"
              y2="7.9"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.60s" }}
            />
            <line
              x1="26"
              y1="7.9"
              x2="14"
              y2="7.9"
              class="ruri-spinner-chase-segment"
              style={{ animationDelay: "0.75s" }}
            />
          </svg>
        )}

        {/* Pulse Variant: Flat hex core pulse */}
        {variant === "pulse" && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            <polygon
              points="10,1.5 30,1.5 38.5,17.5 30,33.5 10,33.5 1.5,17.5"
              stroke="currentColor"
              stroke-width="2"
              class="ruri-spinner-pulse"
            />
            {/* Centered group positioned at (20, 17.5) */}
            <g transform="translate(20, 17.5)">
              <polygon
                points="-4,-7.5 4,-7.5 8,0 4,7.5 -4,7.5 -8,0"
                fill="currentColor"
                class="ruri-spinner-pulse-core"
              />
            </g>
          </svg>
        )}

        {/* Orbit Variant: 6 Inner Flat-Top Hex Nodes (1 -> 2 -> 3 -> 4 -> 5 -> 6 clockwise) */}
        {variant === "orbit" && (
          <svg
            class="w-full h-full text-current overflow-visible"
            viewBox="-6 -6 52 47"
            fill="none"
            stroke="currentColor"
          >
            {/* Outer perimeter flat-top hex frame */}
            <polygon
              points="10,1.5 30,1.5 38.5,17.5 30,33.5 10,33.5 1.5,17.5"
              stroke="currentColor"
              stroke-opacity="0.35"
              stroke-width="2"
            />

            {/* Inner Hex Node 1 (Top-Right) */}
            <polygon
              points="23.25,7.35 25.75,7.35 27,9.5 25.75,11.65 23.25,11.65 22,9.5"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: "0s" }}
            />
            {/* Inner Hex Node 2 (Right) */}
            <polygon
              points="28.25,15.35 30.75,15.35 32,17.5 30.75,19.65 28.25,19.65 27,17.5"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: "0.15s" }}
            />
            {/* Inner Hex Node 3 (Bottom-Right) */}
            <polygon
              points="23.25,23.35 25.75,23.35 27,25.5 25.75,27.65 23.25,27.65 22,25.5"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: "0.30s" }}
            />
            {/* Inner Hex Node 4 (Bottom-Left) */}
            <polygon
              points="14.25,23.35 16.75,23.35 18,25.5 16.75,27.65 14.25,27.65 13,25.5"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: "0.45s" }}
            />
            {/* Inner Hex Node 5 (Left) */}
            <polygon
              points="9.25,15.35 11.75,15.35 13,17.5 11.75,19.65 9.25,19.65 8,17.5"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: "0.60s" }}
            />
            {/* Inner Hex Node 6 (Top-Left) */}
            <polygon
              points="14.25,7.35 16.75,7.35 18,9.5 16.75,11.65 14.25,11.65 13,9.5"
              class="ruri-spinner-corner-node"
              style={{ animationDelay: "0.75s" }}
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
  );
}

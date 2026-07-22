export interface FrameBorderProps {
  shape:
    | "sci-fi"
    | "corners"
    | "rectangle"
    | "cyber"
    | "stripes"
    | "sidebar"
    | string;
  colorHex?: string;
  class?: string;
}

export function FrameBorder({
  shape,
  colorHex,
  class: className = "",
}: FrameBorderProps) {
  const isSciFi = shape === "sci-fi";
  const isCorners = shape === "corners";

  if (!isSciFi && !isCorners) return null;

  const style = colorHex ? { backgroundColor: colorHex } : undefined;
  const strokeColor = colorHex || "currentColor";

  return (
    <div
      class={`ruri-frame-border absolute inset-0 pointer-events-none z-2 ${className}`.trim()}
      aria-hidden="true"
    >
      {isSciFi && (
        <>
          {/* Outer Edge lines */}
          <span
            class="absolute top-0 left-[12px] right-[12px] h-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute right-0 top-[12px] bottom-[12px] w-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute bottom-0 left-[12px] right-[12px] h-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute left-0 top-[12px] bottom-[12px] w-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />

          {/* 4 Diagonal cut SVG lines */}
          <svg
            class="absolute top-0 left-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            viewBox="0 0 12 12"
          >
            <line
              x1="12"
              y1="0"
              x2="0"
              y2="12"
              stroke={strokeColor}
              stroke-width="2"
            />
          </svg>
          <svg
            class="absolute top-0 right-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            viewBox="0 0 12 12"
          >
            <line
              x1="0"
              y1="0"
              x2="12"
              y2="12"
              stroke={strokeColor}
              stroke-width="2"
            />
          </svg>
          <svg
            class="absolute bottom-0 right-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            viewBox="0 0 12 12"
          >
            <line
              x1="0"
              y1="12"
              x2="12"
              y2="0"
              stroke={strokeColor}
              stroke-width="2"
            />
          </svg>
          <svg
            class="absolute bottom-0 left-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            viewBox="0 0 12 12"
          >
            <line
              x1="0"
              y1="0"
              x2="12"
              y2="12"
              stroke={strokeColor}
              stroke-width="2"
            />
          </svg>

          {/* Sci-Fi Decorative Decals & Accents */}
          <span
            class="absolute -top-[3px] left-[24px] w-[16px] h-[3px] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute -top-[3px] left-[44px] w-[6px] h-[3px] opacity-50 group-hover:opacity-90 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute -bottom-[3px] right-[24px] w-[20px] h-[3px] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute -bottom-[3px] right-[48px] w-[8px] h-[3px] opacity-50 group-hover:opacity-90 transition-opacity duration-300"
            style={style}
          />

          {/* Corner Bracket Accents */}
          <span
            class="absolute top-[2px] left-[14px] w-[8px] h-[1px] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute top-[14px] left-[2px] w-[1px] h-[8px] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute top-[2px] right-[14px] w-[8px] h-[1px] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
          <span
            class="absolute top-[14px] right-[2px] w-[1px] h-[8px] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={style}
          />
        </>
      )}

      {isCorners && (
        <>
          <span
            class="absolute inset-0 border opacity-30 group-hover:opacity-60 transition-opacity duration-300"
            style={{ borderColor: strokeColor }}
          />
          <span
            class="absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t-2 border-l-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={{ borderColor: strokeColor }}
          />
          <span
            class="absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t-2 border-r-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={{ borderColor: strokeColor }}
          />
          <span
            class="absolute bottom-[-1px] left-[-1px] w-[10px] h-[10px] border-b-2 border-l-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={{ borderColor: strokeColor }}
          />
          <span
            class="absolute bottom-[-1px] right-[-1px] w-[10px] h-[10px] border-b-2 border-r-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            style={{ borderColor: strokeColor }}
          />
        </>
      )}
    </div>
  );
}

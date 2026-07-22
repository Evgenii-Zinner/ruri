import type { JSX } from "hono/jsx";
import { getVariantClasses, type ThemeVariant } from "../core/theme";
import { STANDARD_HEX_CLIP } from "../core/constants";

export interface ProgressProps extends JSX.HTMLAttributes {
  value: number;
  max?: number;
  variant?: ThemeVariant | "success" | "warning" | "danger" | "default";
  label?: string;
  class?: string;
  segments?: number;
}

export function Progress({
  value,
  max = 100,
  variant = "default",
  label,
  class: className = "",
  segments = 25,
  ...props
}: ProgressProps) {
  const { textClass: colorClass, dropShadow } = getVariantClasses(variant);

  const normalizedValue = Math.max(0, Math.min(value, max));
  const percentage = (normalizedValue / max) * 100;

  // Calculate stepped percentage to create jumping progress
  const stepSize = segments > 0 ? 100 / segments : 1;
  const steppedPercentage = Math.round(percentage / stepSize) * stepSize;

  // Extract height utility class from className to apply directly to the track div
  const classes = className.split(" ");
  const heightClass = classes.find((c) => c.startsWith("h-")) || "h-[10px]";
  const containerClass = classes.filter((c) => !c.startsWith("h-")).join(" ");

  // Calculate 60° flat-top hex angle cut: cut = height/2 * tan(30°) ≈ 0.2887 * height
  let cutPx = "2.89px";
  if (heightClass === "h-2") cutPx = "2.31px";
  else if (heightClass === "h-4") cutPx = "4.62px";
  else if (heightClass === "h-3") cutPx = "3.46px";

  const dynamicClipPath = `polygon(${cutPx} 0, calc(100% - ${cutPx}) 0, 100% 50%, calc(100% - ${cutPx}) 100%, ${cutPx} 100%, 0 50%)`;

  return (
    <div class={`flex flex-col gap-2 ${containerClass}`.trim()} {...props}>
      {label && (
        <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ruriText/70">
          <span>{label}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}

      {/* Sci-Fi Stretched Hex Progress Bar */}
      <div
        class={`relative w-full ${heightClass} ${colorClass}`}
        style={{ clipPath: dynamicClipPath }}
      >
        {/* Dim Track Background */}
        <div class="absolute inset-0 bg-current opacity-15" />

        {/* Active Stepped Fill */}
        <div
          class="absolute left-0 top-0 bottom-0 bg-current transition-all duration-300 ease-out"
          style={{ width: `${steppedPercentage}%`, filter: dropShadow }}
        />

        {/* Loading Head Wrapper */}
        <div
          class="absolute top-0 bottom-0 -translate-x-1/2 transition-all duration-300 ease-out z-10"
          style={{
            left: `${steppedPercentage}%`,
            height: "100%",
            aspectRatio: "1.15 / 1",
          }}
        >
          {/* Solid hex tip */}
          <div
            class="w-full h-full bg-current"
            style={{
              clipPath: STANDARD_HEX_CLIP,
              filter: dropShadow,
            }}
          />
        </div>
      </div>
    </div>
  );
}

import type { Child, JSX } from "hono/jsx";
import { Corners } from "../core/Corners";

export interface TooltipProps extends JSX.HTMLAttributes {
  children?: Child;
  content: string | Child;
  position?: "top" | "bottom" | "left" | "right";
  class?: string;
}

export function Tooltip({
  children,
  content,
  position = "top",
  class: className = "",
  ...props
}: TooltipProps) {
  const positionClasses =
    {
      top: "bottom-full left-1/2 -translate-x-1/2 mb-2.5",
      bottom: "top-full left-1/2 -translate-x-1/2 mt-2.5",
      left: "right-full top-1/2 -translate-y-1/2 mr-2.5",
      right: "left-full top-1/2 -translate-y-1/2 ml-2.5",
    }[position] || "bottom-full left-1/2 -translate-x-1/2 mb-2.5";

  return (
    <div
      class={`group/tooltip inline-block relative ${className}`.trim()}
      {...props}
    >
      {/* Trigger Element */}
      <div class="inline-block">{children}</div>

      {/* Floating Tooltip Content Container */}
      <div
        class={`absolute z-50 hidden group-hover/tooltip:flex flex-col items-center pointer-events-none transition-all duration-200 ${positionClasses}`}
        role="tooltip"
      >
        <div class="relative flex items-center justify-center bg-ruriVoid/95 border border-ruriPrimary/40 shadow-[0_0_12px_rgba(var(--ruri-primary-rgb),0.3)] px-3 py-1.5 rounded-sm whitespace-nowrap text-xs font-mono text-ruriText">
          <Corners variant="panel" class="!w-1.5 !h-1.5" />
          <span class="relative z-10 text-ruriPrimary font-mono text-xs">
            {content}
          </span>
        </div>
      </div>
    </div>
  );
}

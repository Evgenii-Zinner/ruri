import type { Child } from "hono/jsx";

export interface SeparatorProps {
  label?: Child;
  orientation?: "horizontal" | "vertical";
  class?: string;
  [key: string]: any;
}

export function Separator({
  label,
  orientation = "horizontal",
  class: className = "",
  ...props
}: SeparatorProps) {
  if (orientation === "vertical") {
    return (
      <div
        class={`self-stretch w-[1px] bg-ruriPrimary/30 mx-2 ${className}`.trim()}
        {...props}
      />
    );
  }

  return (
    <div class={`flex items-center w-full py-3 ${className}`.trim()} {...props}>
      <div class="flex-grow h-[1px] bg-ruriPrimary/30"></div>
      {label && (
        <span class="mx-3 text-[10px] font-mono tracking-widest uppercase text-ruriPrimary/60 select-none">
          {label}
        </span>
      )}
      {label && <div class="flex-grow h-[1px] bg-ruriPrimary/30"></div>}
    </div>
  );
}

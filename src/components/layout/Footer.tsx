import type { Child } from "hono/jsx";

export interface FooterProps {
  children?: Child;
  status?: string;
  class?: string;
  [key: string]: any;
}

export function Footer({
  children,
  status = "SYS.OK",
  class: className = "",
  ...props
}: FooterProps) {
  return (
    <footer
      class={`w-full border-t border-ruriPrimary/30 bg-ruriVoidBg bg-opacity-90 backdrop-blur-md sticky bottom-0 z-50 px-6 py-2 flex items-center justify-between font-mono text-xs text-ruriText/60 ${className}`.trim()}
      {...props}
    >
      <div class="flex items-center gap-4">
        {/* Animated grid indicator */}
        <div class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></div>
        <span class="tracking-widest uppercase text-ruriPrimary font-bold">
          {status}
        </span>
      </div>

      <div class="flex items-center gap-6">{children}</div>

      {/* Decorative tech lines */}
      <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-ruriPrimary/50 to-transparent"></div>
      <div class="absolute -top-1 left-4 w-12 h-[3px] bg-ruriPrimary/80 skew-x-[45deg]"></div>
    </footer>
  );
}

import type { JSX } from "hono/jsx";

/**
 * Props for the sci-fi styled Textarea component.
 */
export interface TextareaProps extends JSX.HTMLAttributes {
  class?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  name?: string;
}

/**
 * Multiline tactical terminal textarea input control.
 */
export function Textarea({
  class: className = "",
  rows = 4,
  ...props
}: TextareaProps) {
  const containerClass =
    `relative flex bg-ruriVoid border border-ruriPrimary/30 p-3 transition-all duration-300 focus-within:border-ruriPrimary focus-within:shadow-[0_0_10px_rgba(var(--ruri-light-primary-rgb),0.5)] font-mono text-sm text-ruriPrimary ${className}`.trim();

  return (
    <div class={containerClass}>
      <textarea
        rows={rows}
        class="flex-1 bg-transparent border-none outline-none text-ruriPrimary placeholder-ruriPrimary/40 focus:ring-0 w-full resize-y min-h-[80px]"
        {...props}
      ></textarea>
    </div>
  );
}

import type { Child, JSX } from "hono/jsx";

export interface SwitchProps extends JSX.HTMLAttributes {
  checked?: boolean;
  disabled?: boolean;
  label?: Child;
  name?: string;
  value?: string;
  id?: string;
  class?: string;
}

export function Switch({
  checked = false,
  disabled = false,
  label,
  name,
  value,
  id,
  class: className = "",
  ...props
}: SwitchProps) {
  return (
    <label
      class={`relative inline-flex items-center gap-3 cursor-pointer group ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`.trim()}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        name={name}
        value={value}
        id={id}
        class="peer sr-only"
        {...props}
      />

      {/* Switch Track Outlines - Sibling of peer input */}
      <div class="relative w-[32px] h-[20px] text-ruriPrimary pointer-events-none">
        <svg
          class="w-full h-full text-current"
          viewBox="0 0 32 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
        >
          {/* Left Hexagon Outline */}
          <polygon
            points="5,1 15,1 19,10 15,19 5,19 1,10"
            class="opacity-40 group-hover:opacity-60 transition-opacity"
            fill="var(--ruri-surface)"
          />

          {/* Right Hexagon Outline */}
          <polygon
            points="17,1 27,1 31,10 27,19 17,19 13,10"
            class="opacity-40 group-hover:opacity-60 transition-opacity"
            fill="var(--ruri-surface)"
          />
        </svg>
      </div>

      {/* Sliding Solid Hexagon Thumb - Sibling of peer input */}
      <div
        class="absolute left-0 w-[19px] h-[20px] transition-transform duration-300 transform translate-x-0 peer-checked:translate-x-[12px] text-ruriPrimary pointer-events-none"
        style={{ filter: "drop-shadow(0 0 3px currentColor)" }}
      >
        <svg viewBox="0 0 19 20" class="w-full h-full" fill="currentColor">
          <polygon points="5,1 15,1 19,10 15,19 5,19 1,10" />
        </svg>
      </div>

      {label && (
        <span class="font-mono text-sm tracking-wider text-ruriOnSurfaceMuted group-hover:text-ruriPrimary peer-checked:text-ruriPrimary transition-colors">
          {label}
        </span>
      )}
    </label>
  );
}

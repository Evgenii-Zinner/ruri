import type { JSX } from "hono/jsx";

/**
 * Props for the sci-fi styled Input component.
 */
export interface InputProps extends JSX.HTMLAttributes {
  class?: string;
  value?: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  name?: string;
  /** Decorative prefix string displayed before input text (default: '>') */
  prefix?: string;
}

/**
 * Tactical terminal-style text/password input component with custom prompt prefix.
 */
export function Input({
  class: className = "",
  type = "text",
  prefix = ">",
  ...props
}: InputProps) {
  const isPassword = type === "password";
  const containerClass =
    `relative flex items-center bg-ruriVoid border border-ruriPrimary/30 px-3 py-2 transition-all duration-300 focus-within:border-ruriPrimary focus-within:shadow-[0_0_10px_rgba(var(--ruri-light-primary-rgb),0.5)] font-mono text-sm text-ruriPrimary ${className}`.trim();

  return (
    <div class={containerClass}>
      {/* Optional decorative prefix */}
      {prefix && (
        <span class="mr-2 text-ruriPrimary/70 select-none" aria-hidden="true">
          {prefix}
        </span>
      )}
      <div class="relative flex-1 h-full flex items-center">
        <input
          type={isPassword ? "text" : type}
          class="w-full bg-transparent border-none outline-none text-ruriPrimary placeholder-ruriPrimary/40 focus:ring-0 relative z-10"
          style={
            isPassword
              ? "color: transparent; text-shadow: 0 0 0 transparent; caret-color: currentColor;"
              : ""
          }
          oninput={
            isPassword
              ? "this.nextElementSibling.innerText = '⬢'.repeat(this.value.length)"
              : undefined
          }
          {...props}
        />
        {isPassword && (
          <span
            class="absolute left-0 top-0 bottom-0 flex items-center pointer-events-none text-ruriPrimary/95 font-mono tracking-[4px] select-none z-0"
            style={{ filter: "drop-shadow(0 0 2px currentColor)" }}
          >
            {"⬢".repeat(String(props.value || "").length)}
          </span>
        )}
      </div>
    </div>
  );
}

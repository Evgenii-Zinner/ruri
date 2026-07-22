import type { Child, JSX } from "hono/jsx";
import { Corners } from "../core/Corners";
import { getVariantClasses, type ThemeVariant } from "../core/theme";

export interface ButtonProps extends JSX.HTMLAttributes {
  children?: Child;
  shape?:
    | "default"
    | "stepped"
    | "notch"
    | "grate"
    | "dots"
    | "block"
    | "cyber"
    | "stripes"
    | "side-bar"
    | "icon";
  variant?: ThemeVariant;
  class?: string;
  jitter?: boolean;
  type?: "button" | "submit" | "reset";
}

export function Button({
  children,
  shape = "default",
  variant = "default",
  class: className = "",
  jitter = false,
  type = "button",
  ...props
}: ButtonProps) {
  const vStyles = getVariantClasses(variant);
  const colorHex = vStyles.hex;

  const isIcon = shape === "icon";
  const isCyber = shape === "cyber";
  const isStripes = shape === "stripes";
  const isSideBar = shape === "side-bar";

  if (isIcon) {
    return (
      <button
        type={type}
        class={`ruri-btn-icon group/icon ${vStyles.textClass} ${className}`.trim()}
        style={{ color: colorHex }}
        {...props}
      >
        {/* Flat-top hex SVG corner accents */}
        <svg
          class="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 32 28"
          fill="none"
          aria-hidden="true"
          overflow="visible"
        >
          {/* TL corner — always visible */}
          <polyline
            class="ruri-hex-corner ruri-hex-corner-tl"
            points="5.0,5.2 8,0 14,0"
          />
          {/* TR corner — always visible */}
          <polyline
            class="ruri-hex-corner ruri-hex-corner-tr"
            points="18,0 24,0 27.0,5.2"
          />
          {/* R corner — hidden default, shows on hover */}
          <polyline
            class="ruri-hex-corner ruri-hex-corner-r"
            points="29.0,8.8 32,14 29.0,19.2"
          />
          {/* BR corner — always visible */}
          <polyline
            class="ruri-hex-corner ruri-hex-corner-br"
            points="27.0,22.8 24,28 18,28"
          />
          {/* BL corner — hidden default, shows on hover */}
          <polyline
            class="ruri-hex-corner ruri-hex-corner-bl"
            points="14,28 8,28 5.0,22.8"
          />
          {/* L corner — hidden default, shows on hover */}
          <polyline
            class="ruri-hex-corner ruri-hex-corner-l"
            points="3.0,19.2 0,14 3.0,8.8"
          />
        </svg>
        <span class="relative z-10 flex items-center justify-center">
          {children}
        </span>
      </button>
    );
  }

  // Implement the 2-Layer Clip-Path Outline/Glow Trick
  if (isCyber || isStripes || isSideBar) {
    const styleClass = isCyber
      ? "ruri-style-cyber"
      : isStripes
        ? "ruri-style-stripes"
        : "ruri-style-sidebar";

    const wrapperClass =
      `ruri-hud-btn-wrapper ${styleClass} ${vStyles.textClass} ${className}`.trim();

    return (
      <div class={wrapperClass} style={{ color: colorHex }}>
        <button
          type={type}
          class="ruri-hud-btn"
          style={{ color: colorHex }}
          {...props}
        >
          <span class="ruri-hud-btn-content" style={{ color: colorHex }}>
            {isCyber && <span class="hud-dots" />}
            {isStripes && <span class="hud-stripes" />}
            {isSideBar && <span class="hud-side-bar" />}
            <span class="relative z-10">{children}</span>
          </span>
        </button>
      </div>
    );
  }

  // Fallback standard buttons
  const isStepped = shape === "stepped";
  const isNotch = shape === "notch";
  const isGrate = shape === "grate";
  const isDots = shape === "dots";
  const isBlock = shape === "block";

  const shapeClass = isStepped ? "ruri-btn-stepped" : "";
  const buttonClass =
    `ruri-button group ${vStyles.textClass} ${shapeClass} ${jitter ? "jitter" : ""} ${className}`.trim();

  return (
    <button
      type={type}
      class={buttonClass}
      style={{ color: colorHex, borderColor: colorHex }}
      {...props}
    >
      {shape === "default" && <Corners variant="button" />}
      {isBlock && (
        <span class="absolute left-0 top-[15%] bottom-[15%] w-[3px] bg-current opacity-80 group-hover:opacity-100 transition-opacity" />
      )}
      {isNotch && (
        <>
          <span class="absolute -top-[1px] left-[16px] w-[14px] h-[2px] bg-current opacity-70 group-hover:opacity-100 transition-opacity" />
          <span class="absolute -bottom-[1px] right-[16px] w-[14px] h-[2px] bg-current opacity-70 group-hover:opacity-100 transition-opacity" />
        </>
      )}
      {isGrate && (
        <div class="absolute bottom-[2px] right-[8px] flex gap-[2px] pointer-events-none opacity-60 group-hover:opacity-90 transition-opacity">
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
          <span class="w-[1.5px] h-[4px] bg-current skew-x-[-20deg]" />
        </div>
      )}
      {isDots && (
        <div class="absolute bottom-[3px] left-[10px] flex gap-[3px] pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity">
          <span class="w-[2.5px] h-[2.5px] rounded-full bg-current" />
          <span class="w-[2.5px] h-[2.5px] rounded-full bg-current opacity-60" />
          <span class="w-[2.5px] h-[2.5px] rounded-full bg-current opacity-30" />
        </div>
      )}
      <span class="ruri-btn-label">{children}</span>
    </button>
  );
}

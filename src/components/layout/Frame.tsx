import type { Child } from "hono/jsx";
import { FrameBorder } from "../core/FrameBorder";

export interface FrameProps {
  children?: Child;
  variant?: "sci-fi" | "corners" | "cyber" | "stripes" | "sidebar";
  class?: string;
  bgClass?: string;
  contentClass?: string;
  title?: string;
  [key: string]: any;
}

export function Frame({
  children,
  variant = "sci-fi",
  class: className = "",
  bgClass = "",
  contentClass = "p-5 flex-1 w-full flex flex-col",
  title,
  ...props
}: FrameProps) {
  const isSciFi = variant === "sci-fi";
  const isCyber = variant === "cyber";
  const isStripes = variant === "stripes";
  const isSideBar = variant === "sidebar";

  // Apply default text-ruriPrimary only if no custom text-color is specified
  const hasColor = className.includes("text-");
  const colorClass = hasColor ? "" : "text-ruriPrimary";

  // Implement the 2-Layer Clip-Path Outline/Glow Trick for larger frames
  if (isCyber || isStripes || isSideBar) {
    const styleClass = isCyber
      ? "ruri-style-cyber"
      : isStripes
        ? "ruri-style-stripes"
        : "ruri-style-sidebar";

    const wrapperClass =
      `ruri-hud-btn-wrapper w-full h-full ${styleClass} ${colorClass} ${className}`.trim();

    return (
      <div class={wrapperClass} {...props}>
        <div class="ruri-hud-btn w-full h-full">
          <div
            class={`ruri-hud-btn-content w-full h-full min-w-0 ${contentClass}`.trim()}
          >
            {isCyber && <span class="hud-dots" />}
            {isStripes && <span class="hud-stripes" />}
            {isSideBar && <span class="hud-side-bar" />}
            {title && (
              <div class="text-[10px] font-mono uppercase tracking-widest opacity-60 mb-2">
                {title}
              </div>
            )}
            <div class="relative z-10 w-full h-full flex flex-col">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      class={`ruri-frame-wrapper relative group flex flex-col w-full ${colorClass} ${className}`.trim()}
      {...props}
    >
      {/* Background Layer with custom clip-path */}
      <div
        class={`ruri-frame-bg absolute inset-0 -z-1 transition-all duration-300 ${
          isSciFi ? "ruri-clip-sci-fi" : ""
        } ${bgClass}`.trim()}
      />

      {/* SVG Outline Segments */}
      <FrameBorder shape={variant} />

      {/* Frame Header */}
      {title && (
        <div class="px-5 pt-4 text-[10px] font-mono uppercase tracking-widest opacity-60 group-hover:opacity-90 transition-opacity">
          {title}
        </div>
      )}

      {/* Inner Content wrapper */}
      <div class={`relative z-10 w-full h-full ${contentClass}`.trim()}>
        {children}
      </div>
    </div>
  );
}

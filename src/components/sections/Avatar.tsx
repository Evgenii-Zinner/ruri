import type { Child, JSX } from "hono/jsx";
import { Hex } from "../core/Hex";

/**
 * Props for the sci-fi styled Avatar component.
 */
export interface AvatarProps extends JSX.HTMLAttributes {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  shape?: "hex" | "honeycomb" | "sci-fi" | "square";
  status?: "online" | "away" | "busy" | "offline";
  glow?: boolean;
  fallback?: Child;
  class?: string;
}

/**
 * Node/operative user avatar component rendered inside a custom tactical polygon shape with status indicators.
 */
export function Avatar({
  src,
  alt = "",
  size = "md",
  status,
  glow = false,
  fallback,
  class: className = "",
  ...props
}: AvatarProps) {
  const fallbackText = fallback || (alt ? alt.charAt(0).toUpperCase() : "?");

  return (
    <Hex
      size={size}
      src={src}
      label={undefined}
      fallback={fallbackText}
      status={status}
      glow={glow}
      class={`group/avatar ${className}`.trim()}
      {...props}
    />
  );
}

import type { JSX } from "hono/jsx";
import { Corners } from "../core/Corners";

/**
 * Props for the MotionToggle component.
 */
export interface MotionToggleProps extends JSX.HTMLAttributes {
  class?: string;
}

/**
 * Interactive button control to toggle UI motion and reduced animations.
 */
export function MotionToggle({
  class: className = "",
  ...props
}: MotionToggleProps) {
  return (
    <button
      id="motion-toggle"
      class={`ruri-button group ${className}`.trim()}
      aria-label="Toggle animations"
      {...props}
    >
      <Corners variant="button" />

      <span class="ruri-btn-label">⚡ Motion</span>
    </button>
  );
}

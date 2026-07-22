import { Corners } from '../core/Corners'


export interface MotionToggleProps {
  class?: string
  [key: string]: any
}

export function MotionToggle({ class: className = '', ...props }: MotionToggleProps) {
  return (
    <button id="motion-toggle" class={`ruri-button group ${className}`.trim()} aria-label="Toggle animations" {...props}>
      <Corners variant="button" />

      <span class="ruri-btn-label">⚡ Motion</span>
    </button>
  )
}

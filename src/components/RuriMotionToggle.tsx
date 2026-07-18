export interface RuriMotionToggleProps {
  class?: string
  [key: string]: any
}

export function RuriMotionToggle({ class: className = '', ...props }: RuriMotionToggleProps) {
  return (
    <button id="motion-toggle" class={`ruri-button group ${className}`.trim()} aria-label="Toggle animations" {...props}>
      <span class="ruri-btn-corner tl" aria-hidden="true"></span>
      <span class="ruri-btn-corner tr" aria-hidden="true"></span>
      <span class="ruri-btn-corner bl" aria-hidden="true"></span>
      <span class="ruri-btn-corner br" aria-hidden="true"></span>

      <span class="ruri-btn-label">⚡ Motion</span>
    </button>
  )
}

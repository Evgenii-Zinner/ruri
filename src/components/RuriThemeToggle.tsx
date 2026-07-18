export interface RuriThemeToggleProps {
  class?: string
  [key: string]: any
}

export function RuriThemeToggle({ class: className = '', ...props }: RuriThemeToggleProps) {
  return (
    <button id="theme-toggle" class={`ruri-button group ${className}`.trim()} aria-label="Toggle theme" {...props}>
      <span class="ruri-btn-corner tl" aria-hidden="true"></span>
      <span class="ruri-btn-corner tr" aria-hidden="true"></span>
      <span class="ruri-btn-corner bl" aria-hidden="true"></span>
      <span class="ruri-btn-corner br" aria-hidden="true"></span>

      <span class="dark-icon ruri-btn-label">🌙</span>
      <span class="light-icon ruri-btn-label">☀️</span>
    </button>
  )
}

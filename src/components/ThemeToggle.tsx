import { Corners } from './Corners'

export interface ThemeToggleProps {
  class?: string
  [key: string]: any
}

export function ThemeToggle({ class: className = '', ...props }: ThemeToggleProps) {
  return (
    <button id="theme-toggle" class={`ruri-button group ${className}`.trim()} aria-label="Toggle theme" {...props}>
      <Corners variant="button" />

      <span class="dark-icon ruri-btn-label">🌙</span>
      <span class="light-icon ruri-btn-label">☀️</span>
    </button>
  )
}

import { Button } from "./Button";

export interface ThemeToggleProps {
  class?: string;
  [key: string]: any;
}

export function ThemeToggle({
  class: className = "",
  ...props
}: ThemeToggleProps) {
  return (
    <Button
      shape="icon"
      id="theme-toggle"
      class={className}
      aria-label="Toggle theme"
      {...props}
    >
      <span class="dark-icon text-xs">🌙</span>
      <span class="light-icon text-xs">☀️</span>
    </Button>
  );
}

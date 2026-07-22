import type { Child, JSX } from "hono/jsx";
import { Button } from "../actions/Button";

export interface NavLink {
  href: string;
  label: string;
}

export interface NavProps extends JSX.HTMLAttributes {
  brand?: Child;
  links?: NavLink[];
  actions?: Child;
  children?: Child;
  class?: string;
  currentPath?: string;
}

export function Nav({
  brand,
  links = [],
  actions,
  children,
  class: className = "",
  currentPath = "",
  ...props
}: NavProps) {
  return (
    <nav
      class={`ruri-nav sticky top-0 z-50 w-full border-b border-ruriPrimary/20 bg-ruriVoidBg/90 backdrop-blur-md px-4 sm:px-6 py-2.5 ${className}`.trim()}
      {...props}
    >
      <div class="flex items-center justify-between w-full max-w-7xl mx-auto gap-4">
        {/* Brand Logo */}
        <div class="ruri-nav-brand flex-shrink-0">{brand}</div>

        {/* Navigation Links (Desktop) */}
        <div class="ruri-nav-links flex-1 hidden md:flex items-center justify-center gap-6">
          {links.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <a
                href={link.href}
                class={`font-mono text-xs tracking-widest uppercase transition-all hover:text-ruriPrimary ${
                  isActive
                    ? "text-ruriPrimary font-bold border-b-2 border-ruriPrimary pb-0.5 ruri-glow-text"
                    : "text-ruriText/70 hover:opacity-100"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </a>
            );
          })}
          {children}
        </div>

        {/* Right Actions: Theme Switcher & Avatar */}
        <div class="flex items-center gap-3 flex-shrink-0 ml-auto md:ml-0">
          {actions}
          <Button
            shape="icon"
            class="ruri-nav-toggle md:hidden border border-ruriPrimary/30"
            aria-label="Toggle navigation menu"
          >
            <svg
              class="ruri-nav-icon-hamburger w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
            <svg
              class="ruri-nav-icon-close w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </Button>
        </div>
      </div>
    </nav>
  );
}

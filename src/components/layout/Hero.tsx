import type { Child } from "hono/jsx";

export interface HeroProps {
  title?: Child;
  description?: Child;
  children?: Child;
  class?: string;
  [key: string]: any;
}

export function Hero({
  title,
  description,
  children,
  class: className = "",
  ...props
}: HeroProps) {
  return (
    <section class={`ruri-hero ${className}`.trim()} {...props}>
      <div class="z-1 space-y-6 max-w-4xl px-6 text-center">
        {title && (
          <h1 class="ruri-glow-text text-2xl md:text-4xl font-light tracking-widest uppercase font-sans">
            {title}
          </h1>
        )}
        {description && (
          <p class="text-xs md:text-sm opacity-65 leading-relaxed font-sans tracking-wide max-w-2xl mx-auto">
            {description}
          </p>
        )}
        {children && (
          <div class="pt-2 flex gap-4 justify-center">{children}</div>
        )}
      </div>
    </section>
  );
}

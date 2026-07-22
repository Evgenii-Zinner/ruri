import type { Child } from "hono/jsx";

export type TextTag =
  "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "hgroup";

export interface TextProps {
  as?: TextTag;
  children?: Child;
  class?: string;
  glow?: boolean;
  [key: string]: any;
}

export function Text({
  as: Tag = "p",
  children,
  class: className = "",
  glow = false,
  ...props
}: TextProps) {
  const isHeading = ["h1", "h2", "h3", "h4", "h5", "h6"].includes(Tag);
  const glowClass = glow || isHeading ? "ruri-glow-text" : "";
  const combinedClasses = `${glowClass} ${className}`.trim();

  return (
    <Tag class={combinedClasses || undefined} {...props}>
      {children}
    </Tag>
  );
}

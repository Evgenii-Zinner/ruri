import type { Child } from "hono/jsx";
import { Panel, type PanelProps } from "./Panel";

export interface BentoProps {
  children?: Child;
  class?: string;
  [key: string]: any;
}

export function Bento({
  children,
  class: className = "",
  ...props
}: BentoProps) {
  return (
    <div class={`ruri-bento-grid ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export interface BentoItemProps extends PanelProps {
  children?: Child;
  class?: string;
}

export function BentoItem({
  children,
  class: className = "",
  title,
  status,
  shape,
  variant,
  headerRight,
  footer,
  noPadding,
  glow,
  ...props
}: BentoItemProps) {
  return (
    <div class={`ruri-bento-item h-full ${className}`.trim()} {...props}>
      <Panel
        title={title}
        status={status}
        shape={shape}
        variant={variant}
        headerRight={headerRight}
        footer={footer}
        noPadding={noPadding}
        glow={glow}
        class="h-full"
      >
        {children}
      </Panel>
    </div>
  );
}

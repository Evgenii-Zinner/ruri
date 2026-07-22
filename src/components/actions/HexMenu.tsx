import type { Child } from "hono/jsx";
import { Hex } from "../core/Hex";
import type { ThemeVariant } from "../core/theme";
import { HEX_SIZE_DIMENSIONS } from "../core/constants";

export interface HexMenuItem {
  id: string;
  row: number;
  col: number;
  label?: Child;
  icon?: Child;
  src?: string;
  variant?: ThemeVariant;
  color?: string;
  active?: boolean;
  href?: string;
  forId?: string;
  onClick?: string;
  [key: string]: any;
}

export interface HexMenuProps {
  items: HexMenuItem[];
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  gap?: number;
  class?: string;
  [key: string]: any;
}

export function HexMenu({
  items,
  size = "lg",
  gap = 4,
  class: className = "",
  ...props
}: HexMenuProps) {
  if (!items || items.length === 0) return null;

  const { width: hexWidth, height: hexHeight } =
    HEX_SIZE_DIMENSIONS[size] || HEX_SIZE_DIMENSIONS.lg;

  // Calculate container total bounding box
  let maxCol = 0;
  let maxRow = 0;
  items.forEach((item) => {
    if (item.col > maxCol) maxCol = item.col;
    if (item.row > maxRow) maxRow = item.row;
  });

  const colStride = hexWidth * 0.75 + gap;
  const rowStride = hexHeight + gap;

  const totalWidth = (maxCol + 1) * colStride + hexWidth * 0.25;
  const totalHeight = (maxRow + 1) * rowStride + rowStride * 0.5;

  return (
    <div
      class={`relative inline-block ${className}`.trim()}
      style={{
        width: `${totalWidth}px`,
        height: `${totalHeight}px`,
      }}
      {...props}
    >
      {items.map((item) => {
        const isOddCol = item.col % 2 === 1;
        const leftPos = item.col * colStride;
        const topPos = item.row * rowStride + (isOddCol ? rowStride * 0.5 : 0);

        const contentNode = (
          <Hex
            size={size}
            variant={item.variant}
            color={item.color}
            src={item.src}
            icon={item.icon}
            label={item.label}
            active={item.active}
            glow={item.active}
            class="group/hex hover:scale-110 hover:z-30 transition-transform duration-300"
          />
        );

        let wrapperNode = contentNode;
        if (item.href) {
          wrapperNode = (
            <a href={item.href} class="no-underline block">
              {contentNode}
            </a>
          );
        } else if (item.forId) {
          wrapperNode = (
            <label for={item.forId} class="cursor-pointer block">
              {contentNode}
            </label>
          );
        }

        return (
          <div
            key={item.id}
            class="absolute transition-all duration-300 ease-out"
            style={{
              left: `${leftPos}px`,
              top: `${topPos}px`,
            }}
          >
            {wrapperNode}
          </div>
        );
      })}
    </div>
  );
}

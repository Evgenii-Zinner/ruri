// Standardized flat-top hexagon angle cut (60° angle match: cut = height/2 * tan(30°) ≈ 0.2887 * height)
export const stretchedHexClip =
  "polygon(3px 0, calc(100% - 3px) 0, 100% 50%, calc(100% - 3px) 100%, 3px 100%, 0 50%)";
export const stretchedHexClipSmall =
  "polygon(2.3px 0, calc(100% - 2.3px) 0, 100% 50%, calc(100% - 2.3px) 100%, 2.3px 100%, 0 50%)";

// Standard flat-top hex clip path (25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)
export const STANDARD_HEX_CLIP =
  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

// Standard hex size to pixel dimension mappings
export type HexSize = "sm" | "md" | "lg" | "xl" | "2xl";

export const HEX_SIZE_DIMENSIONS: Record<
  HexSize,
  { width: number; height: number; text: string; icon: string }
> = {
  sm: { width: 32, height: 28, text: "text-[9px]", icon: "w-3 h-3" },
  md: { width: 48, height: 42, text: "text-xs", icon: "w-4 h-4" },
  lg: { width: 64, height: 56, text: "text-sm", icon: "w-5 h-5" },
  xl: { width: 96, height: 84, text: "text-base", icon: "w-7 h-7" },
  "2xl": { width: 128, height: 112, text: "text-lg", icon: "w-9 h-9" },
};

// Standardized flat-top hexagon angle cut (60° angle match: cut = height/2 * tan(30°) ≈ 0.2887 * height)
export const stretchedHexClip =
  'polygon(3px 0, calc(100% - 3px) 0, 100% 50%, calc(100% - 3px) 100%, 3px 100%, 0 50%)'
export const stretchedHexClipSmall =
  'polygon(2.3px 0, calc(100% - 2.3px) 0, 100% 50%, calc(100% - 2.3px) 100%, 2.3px 100%, 0 50%)'

// Standard flat-top hex clip path (25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)
export const STANDARD_HEX_CLIP = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'

// Standard hex size to pixel dimension mappings
export type HexSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export const HEX_SIZE_DIMENSIONS: Record<
  HexSize,
  { width: number; height: number; text: string; icon: string }
> = {
  sm: { width: 32, height: 27.7, text: 'text-[8px]', icon: 'w-2.5 h-2.5' },
  md: { width: 48, height: 41.6, text: 'text-[9.5px]', icon: 'w-3.5 h-3.5' },
  lg: { width: 64, height: 55.4, text: 'text-[10px]', icon: 'w-4 h-4' },
  xl: { width: 96, height: 83.1, text: 'text-[11px]', icon: 'w-5 h-5' },
  '2xl': { width: 128, height: 110.9, text: 'text-[13px]', icon: 'w-7 h-7' }
}

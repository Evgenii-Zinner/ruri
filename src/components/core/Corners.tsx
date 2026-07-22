export interface CornersProps {
  variant: 'panel' | 'button'
  color?: string
  class?: string
}

export function Corners({ variant, color, class: className = '' }: CornersProps) {
  const baseClass = variant === 'panel' ? 'ruri-panel-corner' : 'ruri-btn-corner'
  const style = color ? { borderColor: color, color } : undefined

  return (
    <>
      <span class={`${baseClass} tl ${className}`.trim()} style={style} aria-hidden="true"></span>
      <span class={`${baseClass} tr ${className}`.trim()} style={style} aria-hidden="true"></span>
      <span class={`${baseClass} bl ${className}`.trim()} style={style} aria-hidden="true"></span>
      <span class={`${baseClass} br ${className}`.trim()} style={style} aria-hidden="true"></span>
    </>
  )
}

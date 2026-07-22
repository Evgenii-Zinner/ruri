export type ThemeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'

export function getVariantClasses(variant: ThemeVariant | string) {
  switch (variant) {
    case 'success':
      return {
        hex: 'var(--ruri-success)',
        textClass: 'text-[var(--ruri-success)]',
        baseColorClass: 'text-[var(--ruri-success)] border-[var(--ruri-success)]',
        bgClass: 'bg-[var(--ruri-success)]/10',
        stripeColor: 'rgba(var(--ruri-success-rgb), 0.15)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) rgba(var(--ruri-success-rgb),0.25))',
        badgeClass: 'text-[var(--ruri-success)] border-[var(--ruri-success)]/30 bg-[var(--ruri-success)]/10'
      }
    case 'warning':
      return {
        hex: 'var(--ruri-warning)',
        textClass: 'text-[var(--ruri-warning)]',
        baseColorClass: 'text-[var(--ruri-warning)] border-[var(--ruri-warning)]',
        bgClass: 'bg-[var(--ruri-warning)]/10',
        stripeColor: 'rgba(var(--ruri-warning-rgb), 0.15)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) rgba(var(--ruri-warning-rgb),0.25))',
        badgeClass: 'text-[var(--ruri-warning)] border-[var(--ruri-warning)]/30 bg-[var(--ruri-warning)]/10'
      }
    case 'danger':
      return {
        hex: 'var(--ruri-danger)',
        textClass: 'text-[var(--ruri-danger)]',
        baseColorClass: 'text-[var(--ruri-danger)] border-[var(--ruri-danger)]',
        bgClass: 'bg-[var(--ruri-danger)]/10',
        stripeColor: 'rgba(var(--ruri-danger-rgb), 0.15)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) rgba(var(--ruri-danger-rgb),0.25))',
        badgeClass: 'text-[var(--ruri-danger)] border-[var(--ruri-danger)]/30 bg-[var(--ruri-danger)]/10'
      }
    case 'info':
      return {
        hex: 'var(--ruri-info)',
        textClass: 'text-[var(--ruri-info)]',
        baseColorClass: 'text-[var(--ruri-info)] border-[var(--ruri-info)]',
        bgClass: 'bg-[var(--ruri-info)]/10',
        stripeColor: 'rgba(var(--ruri-info-rgb), 0.15)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) rgba(var(--ruri-info-rgb),0.25))',
        badgeClass: 'text-[var(--ruri-info)] border-[var(--ruri-info)]/30 bg-[var(--ruri-info)]/10'
      }
    case 'neutral':
      return {
        hex: 'var(--ruri-neutral)',
        textClass: 'text-[var(--ruri-neutral)]',
        baseColorClass: 'text-[var(--ruri-neutral)] border-[var(--ruri-neutral)]/20',
        bgClass: 'bg-[var(--ruri-neutral)]/5',
        stripeColor: 'rgba(var(--ruri-neutral-rgb), 0.05)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) rgba(var(--ruri-neutral-rgb),0.15))',
        badgeClass: 'text-[var(--ruri-neutral)] border-[var(--ruri-neutral)]/20 bg-[var(--ruri-neutral)]/5'
      }
    case 'default':
    default:
      return {
        hex: 'var(--ruri-primary)',
        textClass: 'text-ruriPrimary',
        baseColorClass: 'text-ruriPrimary border-ruriPrimary',
        bgClass: 'bg-ruriPrimary/10',
        stripeColor: 'rgba(var(--ruri-primary-rgb), 0.15)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) rgba(var(--ruri-primary-rgb),0.25))',
        badgeClass: 'text-ruriPrimary border-ruriPrimary/30 bg-ruriPrimary/10'
      }
  }
}

export type ThemeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'

export function getVariantClasses(variant: ThemeVariant | string) {
  switch (variant) {
    case 'success':
      return {
        hex: 'oklch(var(--ruri-success))',
        textClass: 'text-ruriSuccess',
        baseColorClass: 'text-ruriSuccess border-ruriSuccess',
        bgClass: '',
        bgStyle: 'oklch(var(--ruri-success) / 0.12)',
        stripeColor: 'oklch(var(--ruri-success) / 0.18)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) oklch(var(--ruri-success) / 0.25))',
        badgeClass: 'text-ruriSuccess border-ruriSuccess/30'
      }
    case 'warning':
      return {
        hex: 'oklch(var(--ruri-warning))',
        textClass: 'text-ruriWarning',
        baseColorClass: 'text-ruriWarning border-ruriWarning',
        bgClass: '',
        bgStyle: 'oklch(var(--ruri-warning) / 0.12)',
        stripeColor: 'oklch(var(--ruri-warning) / 0.18)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) oklch(var(--ruri-warning) / 0.25))',
        badgeClass: 'text-ruriWarning border-ruriWarning/30'
      }
    case 'danger':
      return {
        hex: 'oklch(var(--ruri-danger))',
        textClass: 'text-ruriDanger',
        baseColorClass: 'text-ruriDanger border-ruriDanger',
        bgClass: '',
        bgStyle: 'oklch(var(--ruri-danger) / 0.12)',
        stripeColor: 'oklch(var(--ruri-danger) / 0.18)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) oklch(var(--ruri-danger) / 0.25))',
        badgeClass: 'text-ruriDanger border-ruriDanger/30'
      }
    case 'info':
      return {
        hex: 'oklch(var(--ruri-info))',
        textClass: 'text-ruriInfo',
        baseColorClass: 'text-ruriInfo border-ruriInfo',
        bgClass: '',
        bgStyle: 'oklch(var(--ruri-info) / 0.12)',
        stripeColor: 'oklch(var(--ruri-info) / 0.18)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) oklch(var(--ruri-info) / 0.25))',
        badgeClass: 'text-ruriInfo border-ruriInfo/30'
      }
    case 'neutral':
      return {
        hex: 'oklch(var(--ruri-neutral))',
        textClass: 'text-ruriNeutral',
        baseColorClass: 'text-ruriNeutral border-ruriNeutral/20',
        bgClass: '',
        bgStyle: 'oklch(var(--ruri-neutral) / 0.08)',
        stripeColor: 'oklch(var(--ruri-neutral) / 0.10)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) oklch(var(--ruri-neutral) / 0.15))',
        badgeClass: 'text-ruriNeutral border-ruriNeutral/20'
      }
    case 'default':
    default:
      return {
        hex: 'oklch(var(--ruri-primary))',
        textClass: 'text-ruriPrimary',
        baseColorClass: 'text-ruriPrimary border-ruriPrimary',
        bgClass: '',
        bgStyle: 'oklch(var(--ruri-primary) / 0.12)',
        stripeColor: 'oklch(var(--ruri-primary) / 0.18)',
        dropShadow: 'drop-shadow(0 0 var(--ruri-glow-blur) oklch(var(--ruri-primary) / 0.25))',
        badgeClass: 'text-ruriPrimary border-ruriPrimary/30'
      }
  }
}

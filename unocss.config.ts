import { defineConfig, presetUno, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetIcons({
      collections: {
        lucide: () => import('@iconify-json/lucide/icons.json').then(i => i.default),
      },
    }),
  ],
  theme: {
    colors: {
      ruriVoid: 'var(--ruri-bg-void)',
      ruriText: 'var(--ruri-text-main)',
      ruriPrimary: 'rgba(var(--ruri-primary-rgb), <alpha-value>)',
      ruriLightPrimary: 'rgba(var(--ruri-light-primary-rgb), <alpha-value>)',
      
      // Material-Style Surface & Text-On-Surface Token System
      ruriSurface: 'var(--ruri-bg-surface)',
      ruriSurfaceVariant: 'var(--ruri-bg-surface-variant)',
      ruriOnSurface: 'var(--ruri-text-main)',
      ruriOnSurfaceMuted: 'var(--ruri-text-muted)',
      ruriOutline: 'var(--ruri-border-outline)',
    },
  },

  safelist: ['ruri-visible', 'ruri-active-swap', 'nav-open', 'data-theme'],
})

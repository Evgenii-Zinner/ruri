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
      ruriVoid: 'var(--ruri-void-bg)',
      ruriText: 'var(--ruri-on-surface)',
      ruriPrimary: 'rgba(var(--ruri-primary-rgb), <alpha-value>)',
      ruriLightPrimary: 'rgba(var(--ruri-light-primary-rgb), <alpha-value>)',
      
      // Material-Style Surface & Text-On-Surface Token System
      ruriSurface: 'var(--ruri-surface)',
      ruriSurfaceVariant: 'var(--ruri-surface-variant)',
      ruriOnSurface: 'var(--ruri-on-surface)',
      ruriOnSurfaceMuted: 'var(--ruri-on-surface-variant)',
      ruriOutline: 'var(--ruri-outline)',
    },
  },

  safelist: ['ruri-visible', 'ruri-active-swap', 'nav-open', 'data-theme'],
})

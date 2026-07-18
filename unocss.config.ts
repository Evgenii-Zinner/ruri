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
      ruriPrimary: 'var(--ruri-primary)',
      ruriLightPrimary: 'var(--ruri-light-primary-rgb)',
    },
  },

  safelist: ['ruri-visible', 'ruri-active-swap', 'nav-open', 'data-theme'],
})

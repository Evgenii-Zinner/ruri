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
  rules: [
    ['ruri-clip-panel', {
      'clip-path': 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)',
    }],
    ['ruri-clip-notch-double', {
      'clip-path': 'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
    }],
    ['ruri-glow-text', {
      'text-shadow': '0 0 8px rgba(var(--ruri-primary-rgb), 0.6)',
    }],
    ['ruri-shadow-text', {
      'text-shadow': '0 0 4px rgba(var(--ruri-light-primary-rgb), 0.3)',
    }],
  ],
  shortcuts: {
    'ruri-panel': 'relative z-1 ruri-clip-panel bg-ruriVoid border border-ruriPrimary/20',
    'ruri-button': 'px-6 py-3 rounded-none ruri-clip-panel bg-ruriPrimary text-white cursor-pointer hover:--ruri-l-85 transition-all',
  },
  safelist: ['ruri-visible', 'ruri-active-swap', 'nav-open', 'data-theme'],
})

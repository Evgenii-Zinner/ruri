import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, presetUno, presetIcons } from 'unocss'
import { ruriUnoColors, ruriUnoShortcuts, ruriUnoRules, ruriUnoPreflights, ruriUnoSafelist, ruriUnoPostprocess } from './src/unocss'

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
    colors: ruriUnoColors,
  },
  postprocess: ruriUnoPostprocess,
  shortcuts: ruriUnoShortcuts,
  rules: ruriUnoRules,
  preflights: ruriUnoPreflights,
  safelist: ruriUnoSafelist,
})

import { defineConfig } from 'vite'
import devServer from '@hono/vite-dev-server'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [
    UnoCSS(),
    devServer({
      entry: 'src/demo/app.tsx'
    })
  ]
})

# 瑠璃 // Ruri UI Design System

> [!WARNING]
> ### 🌅 Project Sunset & Archived
>
> **Ruri UI** was built specifically as the primary holographic/sci-fi design system for the **[EZ EDGE CMS](https://github.com/Evgenii-Zinner/ez-edge-cms)** project (pairing Hono JSX, HTMX, and UnoCSS).
>
> Following the deprecation and archival of `ez-edge-cms` in favor of EmDash / Astro, Ruri UI is no longer under active development. The repository is archived and preserved in read-only mode for reference.

> A holographic, sci-fi design system and component library built specifically for **Hono JSX**, **HTMX**, and **UnoCSS**.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG-2.1%20AA%20Compliant-emerald.svg)](#-accessibility--wcag-21-aa)
[![Runtime Overhead](https://img.shields.io/badge/Client--Side%20JS-Zero-cyan.svg)](#-features)

Ruri UI provides projection cards, glowing corner vectors, monospaced telemetry views, and sci-fi layout geometry optimized for edge computing (Cloudflare Workers, Deno, Bun) with zero client-side JavaScript bundle overhead.

---

## ✨ Features

- **⚡ Zero JS Overhead**: Powered by server-side Hono JSX and HTMX for hyper-fast sub-millisecond edge rendering.
- **🌗 Seamless Dark & Light Themes**: Fully adaptive OKLCH dynamic color engine with zero-flash client switching.
- **♿ WCAG 2.1 AA Compliant**: Carefully calibrated color contrast ($\ge 4.5:1$ text, $\ge 3.0:1$ UI boundaries) with luminous, non-dirty light theme elevations.
- **📐 Sci-Fi Geometry**: Custom corner bracket vectors, HUD frames, sci-fi clip-paths, and interactive telemetry grids.
- **🎨 UnoCSS Engine**: Preset utility classes for glows, neon drop-shadows, and cybernetic layouts.

---

## 📦 Installation

Add `ruri-ui` directly from GitHub to your project:

### Via package.json

```json
"dependencies": {
  "ruri-ui": "github:Evgenii-Zinner/ruri"
}
```

### Via CLI

```bash
# Bun
bun add github:Evgenii-Zinner/ruri

# NPM
npm install github:Evgenii-Zinner/ruri

# Yarn / PNPM
yarn add github:Evgenii-Zinner/ruri
pnpm add github:Evgenii-Zinner/ruri
```

---

## 🚀 Quick Start

### 1. Register Hono Middleware

Inject the complete Ruri UI CSS design system tokens and dynamic OKLCH engine directly into your Hono app:

```typescript
import { Hono } from 'hono'
import { ruriMiddleware, RURI_CORE_CSS_TOKENS } from 'ruri-ui'

const app = new Hono()

// Injects dynamic theme middleware
app.use('*', ruriMiddleware({ theme: 'auto' }))

app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Ruri UI App</title>
        <style>${RURI_CORE_CSS_TOKENS}</style>
      </head>
      <body>
        <main class="max-w-4xl mx-auto p-8">
          <h1 class="ruri-glow-text text-4xl mb-4">SYSTEM ONLINE</h1>
        </main>
      </body>
    </html>
  `)
})
```

---

## 🛸 Components Overview

### 1. Panel (Holographic Projection Cards)
```tsx
import { Panel } from 'ruri-ui'

export const StatusCard = () => (
  <Panel shape="sci-fi" glow={true} class="p-6">
    <h3 class="ruri-glow-text text-xl">TELEMETRY DATA</h3>
    <p class="text-ruriMuted">All orbital arrays operational.</p>
  </Panel>
)
```

### 2. Button (Corner Brackets & HTMX Compatibility)
```tsx
import { Button } from 'ruri-ui'

export const ActionButton = () => (
  <Button
    variant="primary"
    shape="corner"
    hx-post="/api/initialize"
    hx-swap="outerHTML"
  >
    INITIALIZE SEQUENCE
  </Button>
)
```

### 3. Hero Header
```tsx
import { Hero } from 'ruri-ui'

export const LandingHero = () => (
  <Hero
    title="NEXUS GATEWAY"
    subtitle="Sub-millisecond edge computing CMS engine."
    glow={true}
    shape="cyber"
  />
)
```

### 4. Interactive Components
- **Forms**: `<Input>`, `<Textarea>`, `<Switch>`, `<Checkbox>`
- **Overlays**: `<Dialog>`, `<Tooltip>`
- **Feedback**: `<Alert>` (Variants: `success`, `warning`, `danger`, `info`)
- **Layout**: `<Container>`, `<Header>`, `<Nav>`, `<Footer>`

---

## ♿ Accessibility & WCAG 2.1 AA

Ruri UI strictly adheres to accessibility standards:
- **Contrast Ratios**: Standard text meets or exceeds **4.5:1**, large text and interactive component borders satisfy **3.0:1**.
- **Luminous Light Elevations**: Light theme replaces heavy dark black shadows with soft, translucent primary halos (`rgba(var(--ruri-primary-rgb), 0.08)`) to maintain visual clarity without "dirty" smudges.

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

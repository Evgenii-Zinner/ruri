# 瑠璃 // Ruri UI Design System

Ruri is a futuristic, holographic design system built specifically for **Hono JSX**, **HTMX**, and **UnoCSS**. 

It focuses on floating projection cards, glowing vector lines, monospace telemetry screens, and dynamic SVG rendering, optimized for edge-computing and sub-millisecond page loads with zero client-side JavaScript overhead (other than HTMX).

---

## ⚡ Tech Stack

1.  **Hono JSX**: Server-side UI rendering with JSX syntax. No heavy React runtime bundle.
2.  **HTMX**: Handles live AJAX/polling swaps and dynamic updates, preserving state on the server.
3.  **UnoCSS**: Ultra-fast utility CSS engine running shortcuts for holographic panels, neon typography, and animations.
4.  **Vite + Bun**: Development server and bundling suite.

---

## 🛸 Core Components

*   **`<HoloPanel>`**: Transparent projection container featuring custom cybernetic corner brackets, neon styling (Cyan, Amber, Crimson Danger), and optional floating animations.
*   **`<HoloButton>`**: Glowing edge action buttons with diagnostic notch shapes, animated hover lines, and native HTMX compatibility.
*   **`<HoloTabs>`**: High-contrast, server-ready navigation bars supporting AJAX-fetch targets.
*   **`<HoloTelemetry>`**: Structured monospace grid for displaying system readouts and telemetry streams with color-coded status indices.
*   **`<HoloGraph>`**: Server-rendered SVG line graph featuring custom color schemes, node coordinate rings, and neon path glows.
*   **`<HoloStatus>`**: Diagnostic status flags with active pinging animations.
*   **`<HoloInput>`**: Monospaced text inputs with cybernetic bottom frames and neon focus glows.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Bun](https://bun.sh) installed.

### Installation
Clone or navigate to the directory and run:
```bash
bun install
```

### Setup

1. **Install Dependencies**:
  ```bash
   bun install hono htmx.org unocss
  ```

2. **Configure UnoCSS**:
  - Add `uno.config.ts` (see the documentation for full configuration details).
  - Include UnoCSS in your build pipeline (e.g., Vite, Next.js).

3. **Add Ruri CSS**:
  - Include the **base styles** in your global CSS file.
  - Example:
    ```html
    <link rel="stylesheet" href="/styles/ruri.css">
    ```

4. **Integrate HTMX**:
  - Add HTMX and the SSE extension to your HTML.
  - Configure HTMX for your backend (e.g., Hono):
    ```javascript
    import { Hono } from 'hono';
    const app = new Hono();
    app.get('/', (c) => c.html('<div hx-get="/data" hx-trigger="load">Load Data</div>'));
    ```

### Run Dev Server
Launch Vite dev server:
```bash
bun run dev
```

The application will run by default at `http://localhost:5173`.

---

## 💻 Component Usage Examples

### Button (with HTMX)
```jsx
import { Button } from './components/Button';

export const ActionButton = () => (
  <Button hx-post="/submit" hx-swap="outerHTML" variant="primary">
    Initialize Sequence
  </Button>
);
```

### Panel
```jsx
import { Panel } from './components/Panel';

export const DataPanel = () => (
  <Panel variant="warning">
    <h3 class="ruri-glow-text">System Warning</h3>
    <p>Temperature levels critical.</p>
  </Panel>
);
```

### Tabs
```jsx
import { Tabs } from './components/Tabs';

export const NavigationTabs = () => {
  const tabs = [
    { id: 'overview', label: 'Overview', active: true },
    { id: 'logs', label: 'System Logs' }
  ];
  return <Tabs tabs={tabs} />;
};
```

---

## ❓ Troubleshooting & FAQ

### Common Issues

| Issue | Solution |
| :--- | :--- |
| **Glow effects not visible** | Ensure `--ruri-primary-rgb` is defined in `:root` and browser supports `drop-shadow`. |
| **Animations not triggering** | Check if `IntersectionObserver` is supported in your environment. Add a polyfill if needed. |
| **HTMX swaps not working** | Verify server endpoints exist and HTMX attributes (e.g., `hx-post`) are spelled correctly. |
| **OKLCH colors not rendering** | Ensure you have the proper `@supports` fallbacks or pre-compile to RGB if supporting legacy browsers. |
| **Mobile menu not opening** | Ensure HTMX class-swapping is configured properly for the nav toggle. |
| **Dynamic classes purged by UnoCSS** | Add dynamically generated classes to the `safelist` array in your `uno.config.ts`. |

### Browser Support (2026)

| Feature | Support | Workarounds |
| :--- | :--- | :--- |
| **CSS `clip-path`** | ✅ All Modern | N/A |
| **OKLCH Colors** | ✅ All Modern | Use RGB fallbacks |
| **View Transitions API** | ✅ All Modern | Degrades gracefully |
| **HTMX** | ✅ All Modern | N/A |
| **`@property` (CSS)** | ✅ All Modern | Degrades gracefully |

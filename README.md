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

### Run Dev Server
Launch Vite dev server:
```bash
bun run dev
```

The application will run by default at `http://localhost:5173`.

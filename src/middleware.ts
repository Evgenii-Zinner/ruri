import type { MiddlewareHandler } from 'hono'

export interface RuriMiddlewareOptions {
  /** Target default theme mode ('dark' | 'light' | 'auto') */
  theme?: 'dark' | 'light' | 'auto'
  /** Custom primary hue angle (0-360) for OKLCH engine */
  primaryHue?: number
  /** Additional custom CSS variable overrides */
  customTokens?: Record<string, string>
  /** Whether to inject client-side HTMX swap & interactive control listeners */
  injectClientScript?: boolean
}

/**
 * 100% Complete Ruri UI design system tokens, OKLCH engine variables, base resets,
 * colors, bento grid layout, mouse-tracking spotlights, sci-fi clip-paths, component rules, icon buttons, theme switcher, keyframe animations, and subsystems.
 */
export const RURI_CORE_CSS_TOKENS = `
*, ::before, ::after { box-sizing: border-box; }

:root {
  --ruri-primary-h: 210;
  --ruri-warning-h: 70;
  --ruri-danger-h: 25;
  --ruri-chroma: 0.25;
  --ruri-l: 0.55;
  --ruri-primary-rgb: 0, 195, 255;
  --ruri-primary: rgb(var(--ruri-primary-rgb));
  --ruri-success: #10b981;
  --ruri-success-rgb: 16, 185, 129;
  --ruri-warning: #f59e0b;
  --ruri-warning-rgb: 245, 158, 11;
  --ruri-danger: #f43f5e;
  --ruri-danger-rgb: 244, 63, 94;
  --ruri-info: #00c3ff;
  --ruri-info-rgb: 0, 195, 255;
  --ruri-neutral: #94a3b8;
  --ruri-neutral-rgb: 148, 163, 184;
  --ruri-corner-button-size: 8px;
  --ruri-corner-panel-size: 12px;
  --ruri-corner-stroke: 2px;
  --ruri-corner-offset: 0px;
  --ruri-corner-opacity: 0.85;
  --ruri-corner-hover-opacity: 1.0;
  --ruri-glow-blur: 3px;
  --ruri-glow-opacity: 0.25;
  --ruri-crt-scanline-opacity: 0.35;
  --ruri-oled: #000000;
  --ruri-bg-void: var(--ruri-oled);
  --ruri-text-main: #ffffff;
  --ruri-bg-surface: rgba(2, 6, 12, 0.75);
  --ruri-bg-surface-variant: rgba(13, 23, 38, 0.85);
  --ruri-text-muted: rgba(248, 250, 252, 0.7);
  --ruri-border-outline: rgba(255, 255, 255, 0.12);
  --ruri-shadow-glow: 0 2px 6px oklch(var(--ruri-primary-lch) / 0.05);
  --ruri-shadow-glow-hover: 0 4px 12px oklch(var(--ruri-primary-lch) / 0.15);
  --ruri-panel-bg-color: rgba(2, 6, 12, 0.75);
  --ruri-panel-border-color: oklch(var(--ruri-primary-lch) / 0.2);
  --ruri-panel-shadow-inset: inset 0 0 16px oklch(var(--ruri-primary-lch) / 0.03);
  --ruri-panel-corner-color: oklch(var(--ruri-primary-lch) / 0.55);
  --ruri-panel-corner-hover: rgb(var(--ruri-primary-rgb));
  --ruri-crt-color-1: oklch(var(--ruri-primary-lch) / 0.15);
  --ruri-btn-border: oklch(var(--ruri-primary-lch) / 0.3);
  --ruri-btn-color: rgb(var(--ruri-primary-rgb));
  --ruri-btn-corner-color: oklch(var(--ruri-primary-lch) / 0.55);
  --ruri-btn-hover-border: oklch(var(--ruri-primary-lch) / 0.75);
  --ruri-btn-hover-bg: oklch(var(--ruri-primary-lch) / 0.06);
  --ruri-btn-hover-shadow: 0 0 4px oklch(var(--ruri-primary-lch) / 0.15);
  --ruri-btn-corner-hover: rgb(var(--ruri-primary-rgb));
  --ruri-glow-text-shadow: 0 0 3px currentColor;
  --ruri-glow-text-color: rgb(var(--ruri-primary-rgb));
  --ruri-hud-shadow: drop-shadow(0 0 2px oklch(var(--ruri-primary-lch) / 0.2));
  --ruri-hud-shadow-hover: drop-shadow(0 0 3px currentColor);
  --ruri-nav-bg: rgba(2, 6, 12, 0.85);
  --ruri-nav-border: oklch(var(--ruri-primary-lch) / 0.2);
  --ruri-frame-bg-color: rgba(2, 6, 12, 0.7);
  --ruri-frame-shadow: inset 0 0 12px oklch(var(--ruri-primary-lch) / 0.03);
  --ruri-frame-color: inherit;
  --ruri-frame-bg-hover: rgba(2, 6, 12, 0.85);
  --ruri-frame-shadow-hover: inset 0 0 16px oklch(var(--ruri-primary-lch) / 0.08);
  --ruri-tab-active-shadow: 0 0 3px oklch(var(--ruri-primary-lch) / 0.25);
  --ruri-tab-inactive-color: oklch(var(--ruri-primary-lch) / 0.4);
  --ruri-slider-thumb-bg: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 17'%3E%3Cpolygon points='5.5,1 14.5,1 19,8.5 14.5,16 5.5,16 1,8.5' fill='rgba(0,195,255,0.12)' stroke='rgb(0,195,255)' stroke-width='1.5'/%3E%3C/svg%3E");
  --ruri-hex-grid: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='31.2' height='18' viewBox='0 0 31.2 18'%3E%3Cpath d='M0 9 L5.2 0 L15.6 0 L20.8 9 L15.6 18 L5.2 18 Z M20.8 9 L31.2 9' stroke='rgba(0, 195, 255, 0.08)' stroke-width='0.6' fill='none'/%3E%3C/svg%3E");

  /* Layout container scale — used by Container, Header, Footer components */
  --ruri-container-sm: 640px;
  --ruri-container-md: 768px;
  --ruri-container-lg: 1024px;
  --ruri-container-xl: 1280px;
  --ruri-container-2xl: 1440px;
}

@supports (background: oklch(0% 0 0)) {
  :root {
    --ruri-primary: oklch(var(--ruri-l) var(--ruri-chroma) var(--ruri-primary-h));
  }
}

[data-theme='light'] {
  --ruri-bg-void: #ffffff;
  --ruri-primary-rgb: 0, 100, 200;
  --ruri-primary: rgb(var(--ruri-primary-rgb));
  --ruri-success: #047857;
  --ruri-success-rgb: 4, 120, 87;
  --ruri-warning: #b45309;
  --ruri-warning-rgb: 180, 83, 9;
  --ruri-danger: #be123c;
  --ruri-danger-rgb: 190, 18, 60;
  --ruri-info: #0284c7;
  --ruri-info-rgb: 2, 132, 199;
  --ruri-neutral: #475569;
  --ruri-neutral-rgb: 71, 85, 105;
  --ruri-bg-surface: rgba(240, 245, 255, 0.75);
  --ruri-bg-surface-variant: rgba(226, 232, 240, 0.85);
  --ruri-text-main: #0f172a;
  --ruri-text-muted: rgba(15, 23, 42, 0.7);
  --ruri-border-outline: oklch(var(--ruri-primary-lch) / 0.15);
  --ruri-shadow-glow: 0 2px 6px oklch(var(--ruri-light-primary-lch) / 0.06);
  --ruri-shadow-glow-hover: 0 4px 16px oklch(var(--ruri-light-primary-lch) / 0.14);
  --ruri-panel-bg-color: rgba(240, 245, 255, 0.45);
  --ruri-panel-border-color: oklch(var(--ruri-light-primary-lch) / 0.18);
  --ruri-panel-shadow-inset: inset 0 0 10px oklch(var(--ruri-light-primary-lch) / 0.02);
  --ruri-panel-corner-color: oklch(var(--ruri-light-primary-lch) / 0.45);
  --ruri-panel-corner-hover: rgb(var(--ruri-light-primary-rgb));
  --ruri-crt-color-1: rgba(15, 23, 42, 0.12);
  --ruri-btn-border: oklch(var(--ruri-light-primary-lch) / 0.3);
  --ruri-btn-color: rgb(var(--ruri-light-primary-rgb));
  --ruri-btn-corner-color: oklch(var(--ruri-light-primary-lch) / 0.45);
  --ruri-btn-hover-border: oklch(var(--ruri-light-primary-lch) / 0.7);
  --ruri-btn-hover-bg: oklch(var(--ruri-light-primary-lch) / 0.05);
  --ruri-btn-hover-shadow: 0 1px 4px oklch(var(--ruri-light-primary-lch) / 0.12), inset 0 0 10px oklch(var(--ruri-light-primary-lch) / 0.03);
  --ruri-btn-corner-hover: rgb(var(--ruri-light-primary-rgb));
  --ruri-glow-text-shadow: none;
  --ruri-glow-text-color: rgb(var(--ruri-light-primary-rgb));
  --ruri-hud-shadow: drop-shadow(0 2px 4px oklch(var(--ruri-light-primary-lch) / 0.12));
  --ruri-hud-shadow-hover: drop-shadow(0 0 6px currentColor);
  --ruri-nav-bg: rgba(240, 245, 255, 0.75);
  --ruri-nav-border: oklch(var(--ruri-light-primary-lch) / 0.18);
  --ruri-frame-bg-color: rgba(240, 245, 255, 0.65);
  --ruri-frame-shadow: inset 0 0 10px oklch(var(--ruri-light-primary-lch) / 0.04);
  --ruri-frame-color: rgb(var(--ruri-light-primary-rgb));
  --ruri-frame-bg-hover: rgba(240, 245, 255, 0.8);
  --ruri-frame-shadow-hover: inset 0 0 14px oklch(var(--ruri-light-primary-lch) / 0.08);
  --ruri-tab-active-shadow: none;
  --ruri-tab-inactive-color: oklch(var(--ruri-primary-lch) / 0.5);
  --ruri-slider-thumb-bg: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 17'%3E%3Cpolygon points='5.5,1 14.5,1 19,8.5 14.5,16 5.5,16 1,8.5' fill='rgba(0,100,200,0.12)' stroke='rgb(0,100,200)' stroke-width='1.5'/%3E%3C/svg%3E");
}

/* Theme Toggle Icons */
#theme-toggle .light-icon { display: none; }
#theme-toggle .dark-icon { display: inline; }
[data-theme='light'] #theme-toggle .dark-icon { display: none; }
[data-theme='light'] #theme-toggle .light-icon { display: inline; }

body {
  margin: 0;
  padding: 0;
  background-color: var(--ruri-bg-void);
  color: var(--ruri-text-main);
  font-family: 'Inter', sans-serif;
  transition: background-color 0.3s ease, color 0.3s ease;
  position: relative;
  overflow-x: hidden;
}

body::before {
  content: '';
  position: fixed;
  inset: 0;
  background: radial-gradient(circle at 50% 30%, oklch(var(--ruri-primary-lch) / 0.08) 0%, transparent 70%);
  pointer-events: none;
  z-index: -2;
}

::selection {
  background-color: oklch(var(--ruri-primary-lch) / 0.25);
  color: var(--ruri-text-main);
  text-shadow: 0 0 4px oklch(var(--ruri-primary-lch) / 0.6);
}

* {
  scrollbar-width: thin;
  scrollbar-color: oklch(var(--ruri-primary-lch) / 0.35) oklch(var(--ruri-primary-lch) / 0.05);
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: oklch(var(--ruri-primary-lch) / 0.05); border-radius: 3px; }
::-webkit-scrollbar-thumb { background: oklch(var(--ruri-primary-lch) / 0.35); border-radius: 3px; }

h1, h2, h3, h4, h5, h6, .font-orbitron { font-family: 'Orbitron', sans-serif; letter-spacing: 0.05em; }
.font-mono, pre, code, .font-tech { font-family: 'Share Tech Mono', monospace; }

/* Bento Grid Layout & Asymmetric Spans */
.ruri-bento-grid { display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 1.5rem; }
.ruri-bento-item { position: relative; }
.ruri-bento-item::before { content: ''; position: absolute; inset: 0; background: radial-gradient(600px circle at var(--mouse-x, -1000px) var(--mouse-y, -1000px), oklch(var(--ruri-primary-lch) / 0.15), transparent 40%); pointer-events: none; z-index: 1; opacity: 0; transition: opacity 0.3s ease; border-radius: inherit; }
.ruri-bento-item:hover::before { opacity: 1; }

@media (min-width: 768px) {
  .ruri-bento-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ruri-bento-item.md\\:col-span-2, .ruri-bento-item.col-span-2 { grid-column: span 2 / span 2; }
  .ruri-bento-item.md\\:col-span-3, .ruri-bento-item.col-span-3 { grid-column: span 3 / span 3; }
}

/* Panels & Layout Geometry */
.ruri-panel-wrapper { position: relative; z-index: 1; transform: translateZ(0); transition: filter 0.4s ease; }
.ruri-panel-bg { position: relative; width: 100%; height: 100%; background: var(--ruri-panel-bg-color); border: 1px solid var(--ruri-panel-border-color); box-shadow: var(--ruri-panel-shadow-inset), var(--ruri-shadow-glow); overflow: hidden; transition: border-color 0.4s ease, box-shadow 0.4s ease; }
.ruri-panel-wrapper:hover .ruri-panel-bg, .ruri-panel-wrapper.ruri-mobile-hover .ruri-panel-bg, .ruri-panel-wrapper:focus-within .ruri-panel-bg { box-shadow: var(--ruri-panel-shadow-inset), var(--ruri-shadow-glow-hover); }
.ruri-panel-bg > * { position: relative; z-index: 2; }
.ruri-panel-bg::before { content: ''; position: absolute; inset: 0; background-image: var(--ruri-hex-grid); background-size: 31.2px 18px; pointer-events: none; z-index: 0; opacity: 0.25; transition: opacity 0.4s ease; }
.ruri-panel-wrapper:hover .ruri-panel-bg::before { opacity: 0.55; }
.ruri-panel-bg::after { content: ''; position: absolute; top: -16px; left: 0; right: 0; bottom: -16px; background: repeating-linear-gradient(to bottom, var(--ruri-crt-color-1) 0px, var(--ruri-crt-color-1) 1px, transparent 1px, transparent 4px); background-size: 100% 4px; pointer-events: none; z-index: 1; opacity: var(--ruri-crt-scanline-opacity); animation: ruri-crt-drift 10s linear infinite; transition: opacity 0.4s ease; }
.ruri-panel-wrapper:hover .ruri-panel-bg::after { opacity: 0.85; }

/* Optimize nested panels: hide redundant scanlines and hex grids */
.ruri-panel-wrapper .ruri-panel-wrapper .ruri-panel-bg::before,
.ruri-panel-wrapper .ruri-panel-wrapper .ruri-panel-bg::after,
.ruri-no-crt .ruri-panel-bg::before,
.ruri-no-crt .ruri-panel-bg::after,
.ruri-no-crt .ruri-crt-overlay { display: none !important; opacity: 0 !important; }

@media (max-width: 768px) {
  .ruri-panel-bg::after { background: repeating-linear-gradient(to bottom, var(--ruri-crt-color-1) 0px, var(--ruri-crt-color-1) 0.5px, transparent 0.5px, transparent 2px); background-size: 100% 2px; }
}

@keyframes ruri-crt-drift { from { transform: translateY(0px); } to { transform: translateY(16px); } }

/* Frames & Outlines */
.ruri-frame-wrapper { transition: filter 0.4s ease, transform 0.4s ease; color: var(--ruri-frame-color); }
.ruri-frame-bg { background: var(--ruri-frame-bg-color); border: 1px solid transparent; box-shadow: var(--ruri-frame-shadow); transition: background-color 0.3s, box-shadow 0.3s; }
.ruri-frame-wrapper:hover .ruri-frame-bg { background: var(--ruri-frame-bg-hover); box-shadow: var(--ruri-frame-shadow-hover); }
.ruri-clip-sci-fi { clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px); }
.ruri-clip-cyber { clip-path: polygon(8px 20%, calc(35% - 5px) 20%, calc(35% + 5px) 0%, calc(100% - 8px) 0%, 100% 8px, 100% 80%, calc(65% + 5px) 80%, calc(65% - 5px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 28%); }

/* Navbar */
.ruri-nav { position: sticky; top: 0; z-index: 100; background: var(--ruri-nav-bg); border-bottom: 1px solid var(--ruri-nav-border); padding: 1rem 2rem; transition: background 0.3s ease, border-color 0.3s ease; }
.ruri-nav::after { content: ''; position: absolute; inset: 0; background-image: var(--ruri-hex-grid); background-size: 31.2px 18px; pointer-events: none; z-index: -1; opacity: 0.35; }
.ruri-nav-toggle { display: none !important; }
.ruri-nav-icon-close { display: none !important; }
body.nav-open .ruri-nav-icon-hamburger { display: none !important; }
body.nav-open .ruri-nav-icon-close { display: block !important; }
.ruri-nav-links { display: flex; align-items: center; gap: 2rem; }
.ruri-nav-links a { color: var(--ruri-text-main); opacity: 0.7; text-decoration: none; font-family: 'Inter', sans-serif; font-weight: 300; font-size: 0.8rem; letter-spacing: 0.15em; text-transform: uppercase; transition: opacity 0.2s ease, text-shadow 0.2s ease; }
.ruri-nav-links a:hover { opacity: 1; text-shadow: 0 0 8px oklch(var(--ruri-primary-lch) / 0.5); }
.ruri-nav-links a.ruri-nav-link-active { opacity: 1; text-shadow: 0 0 8px oklch(var(--ruri-primary-lch) / 0.6); border-bottom: 1px solid oklch(var(--ruri-primary-lch) / 0.5); }

@media (max-width: 768px) {
  .ruri-nav-toggle { display: inline-flex !important; align-items: center; justify-content: center; }
  .ruri-nav-links { position: absolute; top: 100%; left: 0; right: 0; z-index: 100; max-height: 0; overflow: hidden; opacity: 0; visibility: hidden; pointer-events: none; transition: max-height 0.35s ease, opacity 0.25s ease, padding 0.35s ease, visibility 0.35s ease; display: flex; flex-direction: column; background: var(--ruri-bg-void); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid oklch(var(--ruri-primary-lch) / 0.3); box-shadow: 0 16px 32px -8px oklch(var(--ruri-primary-lch) / 0.15); padding: 0 1.5rem; gap: 1rem; }
  body.nav-open .ruri-nav-links { max-height: 500px; opacity: 1; visibility: visible; pointer-events: auto; padding: 1.5rem; }
}

/* Tabs */
.ruri-tab-btn { background: none; border: 1px solid transparent; outline: none; -webkit-appearance: none; appearance: none; }
.ruri-tab-active { color: rgb(var(--ruri-primary-rgb)); border-color: oklch(var(--ruri-primary-lch) / 0.6); background: oklch(var(--ruri-primary-lch) / 0.1); text-shadow: var(--ruri-tab-active-shadow); }
.ruri-tab-inactive { color: var(--ruri-tab-inactive-color); border-color: oklch(var(--ruri-primary-lch) / 0.15); }
.ruri-tab-inactive:hover { color: oklch(var(--ruri-primary-lch) / 0.8); border-color: oklch(var(--ruri-primary-lch) / 0.35); background: oklch(var(--ruri-primary-lch) / 0.04); }

/* Buttons & Inputs */
.ruri-button { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; cursor: pointer; padding: 0.55rem 1.8rem; font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 400; letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none; white-space: nowrap; border: 1px solid var(--ruri-btn-border); outline: none; background: transparent; color: var(--ruri-btn-color); transition: border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease, color 0.3s ease; }
.ruri-button:hover, .ruri-button:focus-visible { background: var(--ruri-btn-hover-bg); box-shadow: var(--ruri-btn-hover-shadow); opacity: 0.95; }
.ruri-button:hover .ruri-btn-corner, .ruri-button:focus-visible .ruri-btn-corner { border-color: currentColor; opacity: var(--ruri-corner-hover-opacity); }

.ruri-btn-corner { position: absolute; width: var(--ruri-corner-button-size); height: var(--ruri-corner-button-size); pointer-events: none; box-sizing: border-box; transition: border-color 0.3s ease, opacity 0.3s ease; border-color: currentColor; opacity: var(--ruri-corner-opacity); }
.ruri-btn-corner.tl { top: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-btn-corner.tr { top: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }
.ruri-btn-corner.bl { bottom: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-btn-corner.br { bottom: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }

/* Icon Button (Hexagon Flat-top with SVG corner accents) */
.ruri-btn-icon { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 2.25rem; height: 2rem; cursor: pointer; background: transparent; border: none; outline: none; padding: 0; clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); transition: background 0.25s ease; }
.ruri-btn-icon:hover { background: oklch(var(--ruri-primary-lch) / 0.12); }
.ruri-hex-corner { stroke: oklch(var(--ruri-primary-lch) / 0.65); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; transition: stroke 0.25s ease, opacity 0.25s ease, filter 0.25s ease; }
.ruri-hex-corner-tl, .ruri-hex-corner-bl, .ruri-hex-corner-r { opacity: 1; }
.ruri-hex-corner-tr, .ruri-hex-corner-br, .ruri-hex-corner-l { opacity: 0; }
.ruri-btn-icon:hover .ruri-hex-corner, .ruri-btn-icon:focus-visible .ruri-hex-corner { stroke: var(--ruri-primary); opacity: 1; filter: drop-shadow(0 0 2px oklch(var(--ruri-primary-lch) / 0.35)); }

.ruri-panel-corner { position: absolute; width: var(--ruri-corner-panel-size); height: var(--ruri-corner-panel-size); pointer-events: none; box-sizing: border-box; z-index: 2; transition: border-color 0.4s ease, opacity 0.4s ease; border-color: currentColor; opacity: var(--ruri-corner-opacity); }
.ruri-panel-corner.tl { top: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-panel-corner.tr { top: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }
.ruri-panel-corner.bl { bottom: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-panel-corner.br { bottom: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }

/* HUD Buttons */
.ruri-hud-btn-wrapper { display: inline-block; filter: var(--ruri-hud-shadow); transition: filter 0.3s ease; }
.ruri-hud-btn-wrapper:hover { filter: var(--ruri-hud-shadow-hover); }
.ruri-hud-btn { background: color-mix(in srgb, currentColor 45%, transparent); padding: 0.9px; border: none; cursor: pointer; outline: none; display: block; transition: background 0.3s ease; color: inherit; font-family: inherit; }
.ruri-hud-btn-content { background: var(--ruri-bg-void); color: inherit; font-family: inherit; font-size: 0.7rem; font-weight: 400; letter-spacing: 0.16em; text-transform: uppercase; padding: 0.5rem 1.6rem; display: flex; align-items: center; justify-content: center; position: relative; min-width: min(140px, 100%); transition: all 0.3s ease; }
.ruri-hud-btn:hover .ruri-hud-btn-content { background: color-mix(in srgb, currentColor 12%, var(--ruri-bg-void)); color: inherit; }

.ruri-style-cyber .ruri-hud-btn, .ruri-style-cyber .ruri-hud-btn-content { clip-path: polygon(12px 0%, 35% 0%, 38% 4px, 62% 4px, 65% 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 100%, 0% 12px); }
.ruri-style-cyber .hud-dots { position: absolute; bottom: 5px; left: 14px; width: 32px; height: 4px; background-image: radial-gradient(circle, currentColor 1px, transparent 1.5px); background-size: 8px 4px; background-repeat: repeat-x; opacity: 0.6; transition: opacity 0.3s ease; }
.ruri-style-stripes .ruri-hud-btn, .ruri-style-stripes .ruri-hud-btn-content { clip-path: polygon(0% 0%, 100% 0%, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0% 100%); }
.ruri-style-stripes .hud-stripes { position: absolute; bottom: 4px; right: 14px; width: 40px; height: 3px; background: repeating-linear-gradient(90deg, currentColor, currentColor 1.5px, transparent 1.5px, transparent 4.5px); opacity: 0.7; transition: opacity 0.3s ease; }
.ruri-style-sidebar .ruri-hud-btn, .ruri-style-sidebar .ruri-hud-btn-content { clip-path: polygon(6px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 6px); }
.ruri-style-sidebar .hud-side-bar { position: absolute; left: 4px; top: 4px; bottom: 4px; width: 4px; background-color: currentColor; box-shadow: 0 0 3px currentColor; transition: background-color 0.3s ease, box-shadow 0.3s ease; }

/* Dialogs & Tooltips */
.ruri-dialog-backdrop { animation: ruri-dialog-fade-in 0.2s ease-out forwards; padding-bottom: env(safe-area-inset-bottom); padding-left: env(safe-area-inset-left); padding-right: env(safe-area-inset-right); }
.ruri-dialog-container { animation: ruri-dialog-slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
@keyframes ruri-dialog-fade-in { from { opacity: 0; backdrop-filter: blur(0px); } to { opacity: 1; backdrop-filter: blur(4px); } }
@keyframes ruri-dialog-slide-up { from { opacity: 0; transform: translateY(10px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }

.ruri-tooltip-wrapper { position: relative; display: inline-block; }
.ruri-tooltip-wrapper:focus-within .ruri-tooltip-content, .ruri-tooltip-content.show { display: block !important; animation: ruri-tooltip-fade-in 0.15s ease-out forwards; }
@keyframes ruri-tooltip-fade-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
.ruri-tooltip-arrow { position: absolute; z-index: -1; }
.ruri-tooltip-content[data-pos='top'] .ruri-tooltip-arrow { bottom: -4px; left: 50%; transform: translateX(-50%); }
.ruri-tooltip-content[data-pos='bottom'] .ruri-tooltip-arrow { top: -4px; left: 50%; transform: translateX(-50%) rotate(180deg); }
.ruri-tooltip-content[data-pos='left'] .ruri-tooltip-arrow { right: -4px; top: 50%; transform: translateY(-50%) rotate(-90deg); }
.ruri-tooltip-content[data-pos='right'] .ruri-tooltip-arrow { left: -4px; top: 50%; transform: translateY(-50%) rotate(90deg); }

/* Subsystems: Hex Lists (Perfect Geometric Alignment) */
.ruri-hex-list { position: relative; list-style: none; margin: 0; padding-left: 1.75rem; }

/* Base vertical spine line for root list */
.ruri-hex-list::before { content: ''; position: absolute; top: 0.6rem; bottom: 0.6rem; left: 6px; width: 1px; background: linear-gradient(to bottom, oklch(var(--ruri-primary-lch) / 0.8) 0%, oklch(var(--ruri-primary-lch) / 0.3) 100%); box-shadow: 0 0 2px oklch(var(--ruri-primary-lch) / 0.25); pointer-events: none; z-index: 0; }
.ruri-hex-list-item { position: relative; z-index: 1; }

/* Unordered list bullets & line alignment */
.ruri-hex-list-unordered::before { left: 6px; }
.ruri-hex-list-unordered > .ruri-hex-list-item::before { content: ''; position: absolute; left: -1.75rem; top: 0.45rem; width: 13px; height: 11.2px; background-color: var(--ruri-primary); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); box-shadow: 0 0 2px oklch(var(--ruri-primary-lch) / 0.25); z-index: 2; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease; }
.ruri-hex-list-unordered > .ruri-hex-list-item::after { content: ''; position: absolute; left: calc(-1.75rem + 1.8px); top: calc(0.45rem + 1.5px); width: 9.4px; height: 8.2px; background-color: var(--ruri-bg-void); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); z-index: 3; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
.ruri-hex-list-unordered > .ruri-hex-list-item:hover::before { transform: scale(1.3); background-color: #ffffff; box-shadow: 0 0 4px oklch(var(--ruri-primary-lch) / 0.4); }
.ruri-hex-list-unordered > .ruri-hex-list-item:hover::after { transform: scale(1.3); }

/* Ordered list counters & line alignment */
.ruri-hex-list-ordered { counter-reset: ruri-list-counter; padding-left: 2.25rem; }
.ruri-hex-list-ordered::before { left: 10px; }
.ruri-hex-list-ordered > .ruri-hex-list-item { counter-increment: ruri-list-counter; }
.ruri-hex-list-ordered > .ruri-hex-list-item::before { content: ''; position: absolute; left: -2.25rem; top: 0.15rem; width: 20px; height: 17.3px; background-color: var(--ruri-primary); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); box-shadow: 0 0 6px oklch(var(--ruri-primary-lch) / 0.5); z-index: 2; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease; }
.ruri-hex-list-ordered > .ruri-hex-list-item::after { content: counter(ruri-list-counter); position: absolute; left: calc(-2.25rem + 1.5px); top: calc(0.15rem + 1.3px); width: 17px; height: 14.7px; display: flex; align-items: center; justify-content: center; font-family: 'Share Tech Mono', monospace; font-size: 0.65rem; font-weight: bold; color: var(--ruri-primary); background-color: var(--ruri-bg-void); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); z-index: 3; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, color 0.2s ease; }
.ruri-hex-list-ordered > .ruri-hex-list-item:hover::before { transform: scale(1.2); background-color: #ffffff; box-shadow: 0 0 8px oklch(var(--ruri-primary-lch) / 0.9); }
.ruri-hex-list-ordered > .ruri-hex-list-item:hover::after { transform: scale(1.2); background-color: var(--ruri-primary); color: var(--ruri-bg-void); }

/* Nested lists line override */
.ruri-hex-list-ordered .ruri-hex-list-unordered::before { left: 6px; }
.ruri-hex-list-unordered .ruri-hex-list-ordered::before { left: 10px; }

/* Form Sliders */
.ruri-slider-input { -webkit-appearance: none; appearance: none; background: transparent; cursor: pointer; touch-action: manipulation; }
.ruri-slider-input:focus { outline: none; }
.ruri-slider-input::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; margin-top: -7.5px; background-color: transparent; background-image: var(--ruri-slider-thumb-bg); background-repeat: no-repeat; background-size: contain; filter: drop-shadow(0 0 3px oklch(var(--ruri-primary-lch) / 0.5)); height: 17px; width: 20px; cursor: pointer; border: none; }
.ruri-slider-input::-moz-range-thumb { background-color: transparent; background-image: var(--ruri-slider-thumb-bg); background-repeat: no-repeat; background-size: contain; filter: drop-shadow(0 0 3px oklch(var(--ruri-primary-lch) / 0.5)); height: 17px; width: 20px; cursor: pointer; border: none; }
.ruri-slider-input::-webkit-slider-runnable-track { width: 100%; height: 2px; cursor: pointer; background: transparent; border: none; }
.ruri-slider-input::-moz-range-track { width: 100%; height: 2px; cursor: pointer; background: transparent; border: none; }

/* Badges & Animations */
@keyframes ruri-badge-blink-soft-anim { 0%, 100% { opacity: 0.45; filter: none; } 50% { opacity: 1; filter: drop-shadow(0 0 2px currentColor); } }
.ruri-badge-blink-soft { animation: ruri-badge-blink-soft-anim 2.2s infinite ease-in-out; }

@keyframes ruri-badge-blink-sharp-anim { 0%, 49% { opacity: 0.35; filter: none; transform: scale(1); } 50%, 100% { opacity: 1; filter: drop-shadow(0 0 3px currentColor); transform: scale(1.03); } }
.ruri-badge-blink-sharp { animation: ruri-badge-blink-sharp-anim 1s infinite steps(1); display: inline-flex; }

/* Spinners */
.ruri-spinner-chase-segment { stroke-opacity: 0.15; stroke-width: 1.5px; animation: ruri-spinner-segment-glow 0.9s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
@keyframes ruri-spinner-segment-glow { 0% { stroke-opacity: 0.15; stroke-width: 1.5px; filter: none; } 30% { stroke-opacity: 1; stroke-width: 2.2px; filter: drop-shadow(0 0 3px currentColor); } 60%, 100% { stroke-opacity: 0.15; stroke-width: 1.5px; filter: none; } }

.ruri-spinner-corner-node { fill: currentColor; fill-opacity: 0.15; stroke: currentColor; stroke-width: 1px; stroke-opacity: 0.3; animation: ruri-corner-node-light 0.9s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
@keyframes ruri-corner-node-light { 0% { fill-opacity: 0.15; stroke-opacity: 0.3; filter: none; } 30% { fill-opacity: 1; stroke-opacity: 1; filter: drop-shadow(0 0 3px currentColor); } 60%, 100% { fill-opacity: 0.15; stroke-opacity: 0.3; filter: none; } }

.ruri-spinner-pulse { animation: ruri-pulse-opacity 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
.ruri-spinner-pulse-core { transform-origin: 0 0; animation: ruri-pulse-scale 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }

@keyframes ruri-pulse-opacity { 0%, 100% { opacity: 0.25; stroke-width: 1.5px; } 50% { opacity: 1; stroke-width: 2.5px; } }
@keyframes ruri-pulse-scale { 0%, 100% { transform: scale(0.7); opacity: 0.35; } 50% { transform: scale(1.15); opacity: 1; filter: drop-shadow(0 0 3px currentColor); } }

/* Sci-Fi Glow Text Utilities */
.ruri-glow-text { color: var(--ruri-primary); text-shadow: var(--ruri-glow-text-shadow); }

/* Universal Rich Content Stylesheet (.ruri-content) */
.ruri-content {
  color: var(--ruri-text-main);
  font-family: 'Inter', sans-serif;
  line-height: 1.7;
}

.ruri-content h1,
.ruri-content h2,
.ruri-content h3,
.ruri-content h4 {
  font-family: 'Orbitron', sans-serif;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--ruri-primary);
  text-shadow: var(--ruri-glow-text-shadow, 0 0 3px currentColor);
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.ruri-content h1 {
  font-size: clamp(1.75rem, 3vw + 1rem, 2.5rem);
}

.ruri-content h2 {
  font-size: clamp(1.5rem, 2.5vw + 0.5rem, 2rem);
}

.ruri-content h3 {
  font-size: clamp(1.25rem, 2vw + 0.5rem, 1.75rem);
}

.ruri-content h4 {
  font-size: clamp(1rem, 1.5vw + 0.5rem, 1.25rem);
}

.ruri-content p {
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.ruri-content a {
  color: var(--ruri-primary);
  text-decoration: none;
  opacity: 0.9;
  transition: opacity 0.2s ease, text-shadow 0.2s ease;
}

.ruri-content a:hover {
  opacity: 1;
  text-shadow: var(--ruri-glow-text-shadow, 0 0 6px oklch(var(--ruri-primary-lch) / 0.8));
}

.ruri-content ul,
.ruri-content ol {
  margin-bottom: 1.5rem;
  padding-left: 1.75rem;
  position: relative;
  list-style: none;
}

/* Base vertical spine line for lists */
.ruri-content ul::before,
.ruri-content ol::before {
  content: '';
  position: absolute;
  top: 0.6rem;
  bottom: 0.6rem;
  left: 6px;
  width: 1px;
  background: linear-gradient(
    to bottom,
    oklch(var(--ruri-primary-lch) / 0.8) 0%,
    oklch(var(--ruri-primary-lch) / 0.3) 100%
  );
  box-shadow: 0 0 2px oklch(var(--ruri-primary-lch) / 0.25);
  pointer-events: none;
  z-index: 0;
}

.ruri-content ol::before {
  left: 10px;
}

.ruri-content li {
  position: relative;
  z-index: 1;
  margin-bottom: 0.5rem;
}

/* Unordered list hexagonal bullets */
.ruri-content ul > li::before {
  content: '';
  position: absolute;
  left: -1.75rem;
  top: 0.45rem;
  width: 13px;
  height: 11.2px;
  background-color: var(--ruri-primary);
  clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
  box-shadow: 0 0 2px oklch(var(--ruri-primary-lch) / 0.25);
  z-index: 2;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease;
}

.ruri-content ul > li::after {
  content: '';
  position: absolute;
  left: calc(-1.75rem + 1.8px);
  top: calc(0.45rem + 1.5px);
  width: 9.4px;
  height: 8.2px;
  background-color: var(--ruri-bg-void);
  clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
  z-index: 3;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.ruri-content ul > li:hover::before {
  transform: scale(1.3);
  background-color: #ffffff;
  box-shadow: 0 0 4px oklch(var(--ruri-primary-lch) / 0.4);
}

.ruri-content ul > li:hover::after {
  transform: scale(1.3);
}

/* Ordered list counters */
.ruri-content ol {
  counter-reset: ruri-content-list-counter;
  padding-left: 2.25rem;
}

.ruri-content ol > li {
  counter-increment: ruri-content-list-counter;
}

.ruri-content ol > li::before {
  content: '';
  position: absolute;
  left: -2.25rem;
  top: 0.15rem;
  width: 20px;
  height: 17.3px;
  background-color: var(--ruri-primary);
  clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
  box-shadow: 0 0 6px oklch(var(--ruri-primary-lch) / 0.5);
  z-index: 2;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease;
}

.ruri-content ol > li::after {
  content: counter(ruri-content-list-counter);
  position: absolute;
  left: calc(-2.25rem + 1.5px);
  top: calc(0.15rem + 1.3px);
  width: 17px;
  height: 14.7px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.65rem;
  font-weight: bold;
  color: var(--ruri-primary);
  background-color: var(--ruri-bg-void);
  clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
  z-index: 3;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease,
    color 0.2s ease;
}

.ruri-content ol > li:hover::before {
  transform: scale(1.2);
  background-color: #ffffff;
  box-shadow: 0 0 8px oklch(var(--ruri-primary-lch) / 0.9);
}

.ruri-content ol > li:hover::after {
  transform: scale(1.2);
  background-color: var(--ruri-primary);
  color: var(--ruri-bg-void);
}

.ruri-content blockquote {
  margin: 1.5rem 0;
  padding: 1rem 1.5rem;
  background: var(--ruri-bg-surface-variant);
  border-left: 2px solid var(--ruri-primary);
  box-shadow: -2px 0 6px oklch(var(--ruri-primary-lch) / 0.3);
  font-style: italic;
  color: var(--ruri-text-muted);
}

.ruri-content pre,
.ruri-content code {
  font-family: 'Share Tech Mono', monospace;
  background: var(--ruri-bg-void);
  color: var(--ruri-text-main);
  border: 1px solid oklch(var(--ruri-primary-lch) / 0.3);
  border-radius: 2px;
}

.ruri-content code {
  padding: 0.1rem 0.3rem;
  font-size: 0.85em;
  color: var(--ruri-primary);
}

.ruri-content pre {
  padding: 1rem;
  overflow-x: auto;
  margin-bottom: 1.5rem;
  position: relative;
  box-shadow: inset 0 0 10px oklch(var(--ruri-primary-lch) / 0.05);
}

.ruri-content pre code {
  padding: 0;
  border: none;
  font-size: 0.9em;
  color: inherit;
  background: transparent;
}

/* Embed styles */
.ruri-embed {
  position: relative;
  border: 1px solid var(--ruri-panel-border-color);
  border-radius: var(--ruri-corner-panel-size);
  overflow: hidden;
  background: var(--ruri-panel-bg-color);
  box-shadow: var(--ruri-panel-shadow-inset);
}

.ruri-embed-caption {
  padding: 0.75rem;
  font-size: 0.85rem;
  color: var(--ruri-text-muted);
  background: var(--ruri-bg-surface-variant);
}

/* Table styles */
.ruri-table { width: 100%; text-align: left; border-collapse: collapse; font-family: 'Share Tech Mono', monospace; font-size: 0.875rem; color: var(--ruri-text-main); }
.ruri-table th, .ruri-table td { padding: 0.75rem 1rem; }
.ruri-table th { font-weight: 600; color: var(--ruri-primary); text-transform: uppercase; letter-spacing: 0.05em; background: oklch(var(--ruri-primary-lch) / 0.05); border-bottom: 1px solid oklch(var(--ruri-primary-lch) / 0.3); }
.ruri-table td { border-bottom: 1px solid oklch(var(--ruri-primary-lch) / 0.1); }
.ruri-table tr { transition: background-color 0.2s ease; }
.ruri-table tr:hover { background-color: oklch(var(--ruri-primary-lch) / 0.1); color: var(--ruri-primary); }
.ruri-table-striped tbody tr:nth-child(even) { background-color: oklch(var(--ruri-primary-lch) / 0.04); }
.ruri-table-grid th, .ruri-table-grid td { border-right: 1px solid oklch(var(--ruri-primary-lch) / 0.15); }
.ruri-table-grid th:last-child, .ruri-table-grid td:last-child { border-right: none; }
.ruri-table-sticky thead { position: sticky; top: 0; z-index: 10; background: var(--ruri-bg-surface); backdrop-filter: blur(8px); box-shadow: 0 1px 0 oklch(var(--ruri-primary-lch) / 0.3); }
`

/**
 * Plug-and-Play Hono Middleware (`ruriMiddleware`)
 * Intercepts HTML responses, injecting design system tokens and OKLCH engine variables
 * into full HTML pages without polluting HTMX swapped fragments.
 */
export function ruriMiddleware(options: RuriMiddlewareOptions = {}): MiddlewareHandler {
  return async (c, next) => {
    await next()

    const contentType = c.res.headers.get('Content-Type')
    if (contentType && contentType.includes('text/html')) {
      const responseClone = c.res.clone()
      const html = await responseClone.text()
      const isHtmx = c.req.header('HX-Request') === 'true'

      // For HTMX fragments, return clean HTML without injecting duplicate <style> blocks or scripts
      if (isHtmx) {
        c.res = new Response(html, c.res)
        c.res.headers.delete('Content-Length')
        return
      }

      let customOverrides = ''
      if (options.primaryHue !== undefined) {
        customOverrides += `--ruri-primary-h: ${options.primaryHue}; `
      }
      if (options.customTokens) {
        Object.entries(options.customTokens).forEach(([k, v]) => {
          customOverrides += `${k.startsWith('--') ? k : `--${k}`}: ${v}; `
        })
      }

      const styleBlock = `
<script id="ruri-passive-events">(function(){if(typeof EventTarget!=='undefined'){var a=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(t,f,o){if(t==='touchstart'||t==='touchmove'){if(typeof o==='boolean'){o={capture:o,passive:true};}else if(typeof o==='object'&&o!==null){if(o.passive===undefined)o.passive=true;}else{o={passive:true};}}return a.call(this,t,f,o);};}})();</script>
<style id="ruri-ui-middleware-styles">
${RURI_CORE_CSS_TOKENS}
${customOverrides ? `:root { ${customOverrides} }` : ''}
</style>
`

      const hexSpriteBlock = `
<svg style="display:none" id="ruri-hex-sprite-container">
  <symbol id="ruri-hex-symbol" viewBox="0 0 1000 866">
    <polygon points="250,0 750,0 1000,433 750,866 250,866 0,433"/>
  </symbol>
</svg>
`

      let finalHtml = html

      // Inject into <head> of full HTML page if present
      if (html.includes('</head>')) {
        finalHtml = html.replace('</head>', `${styleBlock}\n</head>`)
      } else {
        finalHtml = `${styleBlock}\n${html}`
      }

      if (options.injectClientScript !== false) {
        if (finalHtml.includes('</body>')) {
          finalHtml = finalHtml.replace('</body>', `${hexSpriteBlock}\n</body>`)
        } else {
          finalHtml = `${finalHtml}\n${hexSpriteBlock}`
        }
      }

      c.res = new Response(finalHtml, c.res)
      c.res.headers.delete('Content-Length')
    }
  }
}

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
 * Embedded Ruri UI design system tokens, base reset rules, sci-fi clip-paths,
 * corner mark positions, keyframes, and component rules.
 */
const RURI_CORE_CSS_TOKENS = `
*, ::before, ::after { box-sizing: border-box; }

:root {
  --ruri-primary-h: 210;
  --ruri-warning-h: 70;
  --ruri-danger-h: 25;
  --ruri-chroma: 0.25;
  --ruri-l: 0.55;
  --ruri-primary-rgb: 0, 195, 255;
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
  --ruri-crt-scanline-opacity: 0.65;
  --ruri-oled: #000000;
  --ruri-bg-void: var(--ruri-oled);
  --ruri-text-main: #ffffff;
  --ruri-bg-surface: rgba(2, 6, 12, 0.75);
  --ruri-bg-surface-variant: rgba(13, 23, 38, 0.85);
  --ruri-text-muted: rgba(248, 250, 252, 0.7);
  --ruri-border-outline: rgba(255, 255, 255, 0.12);
  --ruri-shadow-glow: 0 2px 6px rgba(var(--ruri-primary-rgb), 0.05);
  --ruri-shadow-glow-hover: 0 4px 12px rgba(var(--ruri-primary-rgb), 0.15);
  --ruri-panel-bg-color: rgba(2, 6, 12, 0.75);
  --ruri-panel-border-color: rgba(var(--ruri-primary-rgb), 0.2);
  --ruri-panel-shadow-inset: inset 0 0 16px rgba(var(--ruri-primary-rgb), 0.03);
  --ruri-panel-corner-color: rgba(var(--ruri-primary-rgb), 0.55);
  --ruri-panel-corner-hover: rgb(var(--ruri-primary-rgb));
  --ruri-crt-color-1: rgba(0, 0, 0, 0.45);
  --ruri-btn-border: rgba(var(--ruri-primary-rgb), 0.3);
  --ruri-btn-color: rgb(var(--ruri-primary-rgb));
  --ruri-btn-corner-color: rgba(var(--ruri-primary-rgb), 0.55);
  --ruri-btn-hover-border: rgba(var(--ruri-primary-rgb), 0.75);
  --ruri-btn-hover-bg: rgba(var(--ruri-primary-rgb), 0.06);
  --ruri-btn-hover-shadow: 0 0 4px rgba(var(--ruri-primary-rgb), 0.15);
  --ruri-btn-corner-hover: rgb(var(--ruri-primary-rgb));
  --ruri-glow-text-shadow: 0 0 3px currentColor;
  --ruri-glow-text-color: rgb(var(--ruri-primary-rgb));
  --ruri-hud-shadow: drop-shadow(0 0 2px rgba(var(--ruri-primary-rgb), 0.2));
  --ruri-hud-shadow-hover: drop-shadow(0 0 3px currentColor);
  --ruri-nav-bg: rgba(2, 6, 12, 0.85);
  --ruri-nav-border: rgba(var(--ruri-primary-rgb), 0.2);
  --ruri-frame-bg-color: rgba(2, 6, 12, 0.7);
  --ruri-frame-shadow: inset 0 0 12px rgba(var(--ruri-primary-rgb), 0.03);
  --ruri-frame-color: inherit;
  --ruri-frame-bg-hover: rgba(2, 6, 12, 0.85);
  --ruri-frame-shadow-hover: inset 0 0 16px rgba(var(--ruri-primary-rgb), 0.08);
  --ruri-tab-active-shadow: 0 0 3px rgba(var(--ruri-primary-rgb), 0.25);
  --ruri-tab-inactive-color: rgba(var(--ruri-primary-rgb), 0.4);
  --ruri-hex-grid: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='31.2' height='18' viewBox='0 0 31.2 18'%3E%3Cpath d='M0 9 L5.2 0 L15.6 0 L20.8 9 L15.6 18 L5.2 18 Z M20.8 9 L31.2 9' stroke='rgba(0, 195, 255, 0.08)' stroke-width='0.6' fill='none'/%3E%3C/svg%3E");
}

[data-theme='light'] {
  --ruri-bg-void: #ffffff;
  --ruri-primary-rgb: 0, 100, 200;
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
  --ruri-border-outline: rgba(0, 0, 0, 0.12);
  --ruri-shadow-glow: 0 2px 6px rgba(var(--ruri-light-primary-rgb), 0.06);
  --ruri-shadow-glow-hover: 0 4px 16px rgba(var(--ruri-light-primary-rgb), 0.14);
  --ruri-panel-bg-color: rgba(240, 245, 255, 0.45);
  --ruri-panel-border-color: rgba(var(--ruri-light-primary-rgb), 0.18);
  --ruri-panel-shadow-inset: inset 0 0 10px rgba(var(--ruri-light-primary-rgb), 0.02);
  --ruri-panel-corner-color: rgba(var(--ruri-light-primary-rgb), 0.45);
  --ruri-panel-corner-hover: rgb(var(--ruri-light-primary-rgb));
  --ruri-crt-color-1: rgba(255, 255, 255, 0.45);
  --ruri-btn-border: rgba(var(--ruri-light-primary-rgb), 0.3);
  --ruri-btn-color: rgb(var(--ruri-light-primary-rgb));
  --ruri-btn-corner-color: rgba(var(--ruri-light-primary-rgb), 0.45);
  --ruri-btn-hover-border: rgba(var(--ruri-light-primary-rgb), 0.7);
  --ruri-btn-hover-bg: rgba(var(--ruri-light-primary-rgb), 0.05);
  --ruri-btn-hover-shadow: 0 1px 4px rgba(var(--ruri-light-primary-rgb), 0.12), inset 0 0 10px rgba(var(--ruri-light-primary-rgb), 0.03);
  --ruri-btn-corner-hover: rgb(var(--ruri-light-primary-rgb));
  --ruri-glow-text-shadow: none;
  --ruri-glow-text-color: rgb(var(--ruri-light-primary-rgb));
  --ruri-hud-shadow: drop-shadow(0 2px 4px rgba(var(--ruri-light-primary-rgb), 0.12));
  --ruri-hud-shadow-hover: drop-shadow(0 0 6px currentColor);
  --ruri-nav-bg: rgba(240, 245, 255, 0.75);
  --ruri-nav-border: rgba(var(--ruri-light-primary-rgb), 0.18);
  --ruri-frame-bg-color: rgba(240, 245, 255, 0.65);
  --ruri-frame-shadow: inset 0 0 10px rgba(var(--ruri-light-primary-rgb), 0.04);
  --ruri-frame-color: rgb(var(--ruri-light-primary-rgb));
  --ruri-frame-bg-hover: rgba(240, 245, 255, 0.8);
  --ruri-frame-shadow-hover: inset 0 0 14px rgba(var(--ruri-light-primary-rgb), 0.08);
  --ruri-tab-active-shadow: none;
  --ruri-tab-inactive-color: rgba(var(--ruri-primary-rgb), 0.5);
}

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

::selection {
  background-color: rgba(var(--ruri-primary-rgb), 0.25);
  color: var(--ruri-text-main);
  text-shadow: 0 0 4px rgba(var(--ruri-primary-rgb), 0.6);
}

* {
  scrollbar-width: thin;
  scrollbar-color: rgba(var(--ruri-primary-rgb), 0.35) rgba(var(--ruri-primary-rgb), 0.05);
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: rgba(var(--ruri-primary-rgb), 0.05); border-radius: 3px; }
::-webkit-scrollbar-thumb { background: rgba(var(--ruri-primary-rgb), 0.35); border-radius: 3px; }

.ruri-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.55rem 1.8rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
  border: 1px solid var(--ruri-btn-border);
  outline: none;
  background: transparent;
  color: var(--ruri-btn-color);
  transition: border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
}

.ruri-btn-corner {
  position: absolute;
  width: var(--ruri-corner-button-size);
  height: var(--ruri-corner-button-size);
  pointer-events: none;
  box-sizing: border-box;
  transition: border-color 0.3s ease, opacity 0.3s ease;
  border-color: currentColor;
  opacity: var(--ruri-corner-opacity);
}

.ruri-btn-corner.tl { top: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-btn-corner.tr { top: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }
.ruri-btn-corner.bl { bottom: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-btn-corner.br { bottom: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }

.ruri-panel-corner {
  position: absolute;
  width: var(--ruri-corner-panel-size);
  height: var(--ruri-corner-panel-size);
  pointer-events: none;
  box-sizing: border-box;
  z-index: 2;
  transition: border-color 0.4s ease, opacity 0.4s ease;
  border-color: currentColor;
  opacity: var(--ruri-corner-opacity);
}

.ruri-panel-corner.tl { top: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-panel-corner.tr { top: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-top: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }
.ruri-panel-corner.bl { bottom: var(--ruri-corner-offset); left: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-left: var(--ruri-corner-stroke) solid currentColor; }
.ruri-panel-corner.br { bottom: var(--ruri-corner-offset); right: var(--ruri-corner-offset); border-bottom: var(--ruri-corner-stroke) solid currentColor; border-right: var(--ruri-corner-stroke) solid currentColor; }

@keyframes ruri-badge-blink-soft-anim {
  0%, 100% { opacity: 0.45; filter: none; }
  50% { opacity: 1; filter: drop-shadow(0 0 2px currentColor); }
}

.ruri-badge-blink-soft { animation: ruri-badge-blink-soft-anim 2.2s infinite ease-in-out; }
`

/**
 * Client-side listener snippet for HTMX swap style re-evaluation.
 */
const RURI_HTMX_SWAP_SCRIPT = `
<script>
if (typeof window !== 'undefined' && !window.__ruriHtmxBound) {
  window.__ruriHtmxBound = true;
  document.body?.addEventListener('htmx:afterSwap', function(evt) {
    if (evt && evt.detail && evt.detail.target) {
      evt.detail.target.querySelectorAll('.group/hex').forEach(function(el) {
        el.style.transform = 'scale(1)';
      });
    }
  });
}
</script>
`

/**
 * Plug-and-Play Hono Middleware (`ruriMiddleware`)
 * Intercepts HTML responses, injecting design system tokens, OKLCH engine variables,
 * and HTMX swap enhancements dynamically into full pages or HTMX fragments.
 */
export function ruriMiddleware(options: RuriMiddlewareOptions = {}): MiddlewareHandler {
  return async (c, next) => {
    await next()

    const contentType = c.res.headers.get('Content-Type')
    if (contentType && contentType.includes('text/html')) {
      const responseClone = c.res.clone()
      const html = await responseClone.text()
      const isHtmx = c.req.header('HX-Request') === 'true'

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
<style id="ruri-ui-middleware-styles">
${RURI_CORE_CSS_TOKENS}
${customOverrides ? `:root { ${customOverrides} }` : ''}
</style>
`

      let finalHtml = html

      if (isHtmx) {
        // Injects style block at top of HTMX swapped fragment
        finalHtml = `${styleBlock}\n${html}`
      } else {
        // Inject into <head> of full HTML page if present
        if (html.includes('</head>')) {
          finalHtml = html.replace('</head>', `${styleBlock}\n</head>`)
        } else {
          finalHtml = `${styleBlock}\n${html}`
        }

        if (options.injectClientScript !== false) {
          if (finalHtml.includes('</body>')) {
            finalHtml = finalHtml.replace('</body>', `${RURI_HTMX_SWAP_SCRIPT}\n</body>`)
          } else {
            finalHtml = `${finalHtml}\n${RURI_HTMX_SWAP_SCRIPT}`
          }
        }
      }

      c.res = new Response(finalHtml, c.res)
      c.res.headers.delete('Content-Length')
    }
  }
}

export const ruriUnoColors = {
  ruriVoid: 'var(--ruri-bg-void)',
  ruriText: 'var(--ruri-text-main)',
  ruriPrimary: 'oklch(var(--ruri-primary-lch) / <alpha-value>)',
  ruriLightPrimary: 'oklch(var(--ruri-light-primary-lch) / <alpha-value>)',
  ruriSurface: 'var(--ruri-bg-surface)',
  ruriSurfaceVariant: 'var(--ruri-bg-surface-variant)',
  ruriOnSurface: 'var(--ruri-text-main)',
  ruriOnSurfaceMuted: 'var(--ruri-text-muted)',
  ruriOutline: 'var(--ruri-border-outline)',
  ruriSuccess: 'oklch(var(--ruri-success-lch) / <alpha-value>)',
  ruriWarning: 'oklch(var(--ruri-warning-lch) / <alpha-value>)',
  ruriDanger: 'oklch(var(--ruri-danger-lch) / <alpha-value>)',
  ruriInfo: 'oklch(var(--ruri-info-lch) / <alpha-value>)',
  ruriNeutral: 'oklch(var(--ruri-neutral-lch) / <alpha-value>)'
}

export const ruriUnoShortcuts = {
  'ruri-button':
    'relative inline-flex items-center justify-center gap-2 px-7 py-2 text-xs font-mono tracking-widest uppercase border border-[var(--ruri-btn-border)] text-[var(--ruri-btn-color)] bg-transparent transition-all cursor-pointer select-none no-underline whitespace-nowrap outline-none',
  'ruri-panel':
    'relative p-6 border border-[var(--ruri-panel-border-color)] bg-[var(--ruri-bg-surface)] backdrop-blur-md transition-all',
  'ruri-badge':
    'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono uppercase tracking-wider border rounded-sm'
}

export const ruriUnoRules: any[] = [
  [
    'ruri-clip-hex',
    { 'clip-path': 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }
  ],
  [
    'ruri-clip-notch',
    {
      'clip-path':
        'polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)'
    }
  ],
  [
    /^ruri-text-(xs|sm|base|lg|xl|2xl|3xl|4xl)$/,
    ([, size]: any) => ({ 'font-size': `var(--ruri-text-${size})` })
  ],
  [
    /^ruri-container-(sm|md|lg|xl|2xl)$/,
    ([, size]: any) => ({
      'max-width': `var(--ruri-container-${size})`,
      width: '100%',
      margin: '0 auto'
    })
  ]
]

export const ruriUnoPreflights: any[] = [
  {
    getCSS: () => `
*, ::before, ::after { box-sizing: border-box; }

:root {
  /* Spacing Scale (8px based) */
  --ruri-space-1: 0.5rem;
  --ruri-space-2: 1rem;
  --ruri-space-3: 1.5rem;
  --ruri-space-4: 2rem;
  --ruri-space-5: 2.5rem;
  --ruri-space-6: 3rem;
  --ruri-space-7: 3.5rem;
  --ruri-space-8: 4rem;
  --ruri-space-9: 4.5rem;
  --ruri-space-10: 5rem;
  --ruri-space-11: 5.5rem;
  --ruri-space-12: 6rem;

  /* Fluid Typography Scale */
  --ruri-text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
  --ruri-text-sm: clamp(0.875rem, 0.825rem + 0.25vw, 1rem);
  --ruri-text-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --ruri-text-lg: clamp(1.125rem, 1.075rem + 0.25vw, 1.25rem);
  --ruri-text-xl: clamp(1.25rem, 1.2rem + 0.25vw, 1.5rem);
  --ruri-text-2xl: clamp(1.5rem, 1.4rem + 0.5vw, 1.875rem);
  --ruri-text-3xl: clamp(1.875rem, 1.7rem + 0.8vw, 2.25rem);
  --ruri-text-4xl: clamp(2.25rem, 2rem + 1.2vw, 3rem);

  /* Container Max Widths */
  --ruri-container-sm: 640px;
  --ruri-container-md: 768px;
  --ruri-container-lg: 1024px;
  --ruri-container-xl: 1280px;
  --ruri-container-2xl: 1536px;

  /* OKLCH Raw Tuples (L C H) */
  --ruri-primary-lch: 0.72 0.20 210;
  --ruri-light-primary-lch: 0.45 0.20 210;
  --ruri-success-lch: 0.68 0.19 155;
  --ruri-warning-lch: 0.76 0.18 75;
  --ruri-danger-lch: 0.64 0.22 20;
  --ruri-info-lch: 0.72 0.20 210;
  --ruri-neutral-lch: 0.68 0.04 240;

  /* Evaluated Color Variables for Raw CSS Use */
  --ruri-primary: oklch(var(--ruri-primary-lch));
  --ruri-success: oklch(var(--ruri-success-lch));
  --ruri-warning: oklch(var(--ruri-warning-lch));
  --ruri-danger: oklch(var(--ruri-danger-lch));
  --ruri-info: oklch(var(--ruri-info-lch));
  --ruri-neutral: oklch(var(--ruri-neutral-lch));

  --ruri-corner-button-size: 8px;
  --ruri-corner-panel-size: 12px;
  --ruri-corner-stroke: 2px;
  --ruri-corner-offset: 0px;
  --ruri-corner-opacity: 0.85;
  --ruri-corner-hover-opacity: 1.0;
  --ruri-glow-blur: 3px;
  --ruri-glow-opacity: 0.25;
  --ruri-crt-scanline-opacity: 0.35;
  --ruri-bg-void: oklch(0% 0 0);
  --ruri-text-main: oklch(100% 0 0);
  --ruri-bg-surface: oklch(14% 0.015 240 / 0.75);
  --ruri-bg-surface-variant: oklch(18% 0.03 240 / 0.85);
  --ruri-text-muted: oklch(85% 0.01 240 / 0.7);
  --ruri-border-outline: oklch(100% 0 0 / 0.12);
  --ruri-shadow-glow: 0 2px 6px oklch(var(--ruri-primary-lch) / 0.05);
  --ruri-shadow-glow-hover: 0 4px 12px oklch(var(--ruri-primary-lch) / 0.15);
  --ruri-panel-bg-color: oklch(14% 0.015 240 / 0.75);
  --ruri-panel-border-color: oklch(var(--ruri-primary-lch) / 0.2);
  --ruri-panel-shadow-inset: inset 0 0 16px oklch(var(--ruri-primary-lch) / 0.03);
  --ruri-panel-corner-color: oklch(var(--ruri-primary-lch) / 0.55);
  --ruri-panel-corner-hover: oklch(var(--ruri-primary-lch));
  --ruri-crt-color-1: oklch(0% 0 0 / 0.35);
  --ruri-btn-border: oklch(var(--ruri-primary-lch) / 0.3);
  --ruri-btn-color: oklch(var(--ruri-primary-lch));
  --ruri-btn-corner-color: oklch(var(--ruri-primary-lch) / 0.55);
  --ruri-btn-hover-border: oklch(var(--ruri-primary-lch) / 0.75);
  --ruri-btn-hover-bg: oklch(var(--ruri-primary-lch) / 0.06);
  --ruri-btn-hover-shadow: 0 0 4px oklch(var(--ruri-primary-lch) / 0.15);
  --ruri-btn-corner-hover: oklch(var(--ruri-primary-lch));
  --ruri-glow-text-shadow: 0 0 3px currentColor;
  --ruri-glow-text-color: oklch(var(--ruri-primary-lch));
  --ruri-hud-shadow: drop-shadow(0 0 2px oklch(var(--ruri-primary-lch) / 0.2));
  --ruri-hud-shadow-hover: drop-shadow(0 0 3px currentColor);
  --ruri-nav-bg: oklch(0% 0 0 / 0.85);
  --ruri-nav-border: oklch(var(--ruri-primary-lch) / 0.2);
  --ruri-frame-bg-color: oklch(0% 0 0 / 0.7);
  --ruri-frame-shadow: inset 0 0 12px oklch(var(--ruri-primary-lch) / 0.03);
  --ruri-frame-color: inherit;
  --ruri-frame-bg-hover: oklch(0% 0 0 / 0.85);
  --ruri-frame-shadow-hover: inset 0 0 16px oklch(var(--ruri-primary-lch) / 0.08);
  --ruri-tab-active-shadow: 0 0 3px oklch(var(--ruri-primary-lch) / 0.25);
  --ruri-tab-inactive-color: oklch(var(--ruri-primary-lch) / 0.4);
  --ruri-slider-thumb-bg: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 17'%3E%3Cpolygon points='5.5,1 14.5,1 19,8.5 14.5,16 5.5,16 1,8.5' fill='rgba(0,195,255,0.12)' stroke='rgb(0,195,255)' stroke-width='1.5'/%3E%3C/svg%3E");
  --ruri-hex-grid: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='31.2' height='18' viewBox='0 0 31.2 18'%3E%3Cpath d='M0 9 L5.2 0 L15.6 0 L20.8 9 L15.6 18 L5.2 18 Z M20.8 9 L31.2 9' stroke='rgba(0, 195, 255, 0.08)' stroke-width='0.6' fill='none'/%3E%3C/svg%3E");
}

[data-theme='light'] {
  --ruri-primary-lch: 0.45 0.22 210;
  --ruri-light-primary-lch: 0.40 0.20 210;
  --ruri-success-lch: 0.45 0.18 155;
  --ruri-warning-lch: 0.50 0.18 75;
  --ruri-danger-lch: 0.48 0.20 20;
  --ruri-info-lch: 0.45 0.22 210;
  --ruri-neutral-lch: 0.45 0.04 240;

  --ruri-primary: oklch(var(--ruri-primary-lch));
  --ruri-success: oklch(var(--ruri-success-lch));
  --ruri-warning: oklch(var(--ruri-warning-lch));
  --ruri-danger: oklch(var(--ruri-danger-lch));
  --ruri-info: oklch(var(--ruri-info-lch));
  --ruri-neutral: oklch(var(--ruri-neutral-lch));

  --ruri-bg-void: oklch(100% 0 0);
  --ruri-text-main: oklch(15% 0.02 240);
  --ruri-bg-surface: oklch(96% 0.01 240 / 0.75);
  --ruri-bg-surface-variant: oklch(92% 0.02 240 / 0.85);
  --ruri-text-muted: oklch(35% 0.02 240 / 0.7);
  --ruri-border-outline: oklch(0% 0 0 / 0.12);

  --ruri-shadow-glow: 0 2px 6px oklch(var(--ruri-primary-lch) / 0.06);
  --ruri-shadow-glow-hover: 0 4px 16px oklch(var(--ruri-primary-lch) / 0.14);
  --ruri-panel-bg-color: oklch(96% 0.01 240 / 0.45);
  --ruri-panel-border-color: oklch(var(--ruri-primary-lch) / 0.18);
  --ruri-panel-shadow-inset: inset 0 0 10px oklch(var(--ruri-primary-lch) / 0.02);
  --ruri-panel-corner-color: oklch(var(--ruri-primary-lch) / 0.45);
  --ruri-panel-corner-hover: oklch(var(--ruri-primary-lch));
  --ruri-crt-color-1: oklch(15% 0.02 240 / 0.12);
  --ruri-btn-border: oklch(var(--ruri-primary-lch) / 0.3);
  --ruri-btn-color: oklch(var(--ruri-primary-lch));
  --ruri-btn-corner-color: oklch(var(--ruri-primary-lch) / 0.45);
  --ruri-btn-hover-border: oklch(var(--ruri-primary-lch) / 0.7);
  --ruri-btn-hover-bg: oklch(var(--ruri-primary-lch) / 0.05);
  --ruri-btn-hover-shadow: 0 1px 4px oklch(var(--ruri-primary-lch) / 0.12), inset 0 0 10px oklch(var(--ruri-primary-lch) / 0.03);
  --ruri-btn-corner-hover: oklch(var(--ruri-primary-lch));
  --ruri-glow-text-shadow: none;
  --ruri-glow-text-color: oklch(var(--ruri-primary-lch));
  --ruri-hud-shadow: drop-shadow(0 2px 4px oklch(var(--ruri-primary-lch) / 0.12));
  --ruri-hud-shadow-hover: drop-shadow(0 0 6px currentColor);
  --ruri-nav-bg: oklch(96% 0.01 240 / 0.75);
  --ruri-nav-border: oklch(var(--ruri-primary-lch) / 0.18);
  --ruri-frame-bg-color: oklch(96% 0.01 240 / 0.65);
  --ruri-frame-shadow: inset 0 0 10px oklch(var(--ruri-primary-lch) / 0.04);
  --ruri-frame-color: oklch(var(--ruri-primary-lch));
  --ruri-frame-bg-hover: oklch(96% 0.01 240 / 0.8);
  --ruri-frame-shadow-hover: inset 0 0 14px oklch(var(--ruri-primary-lch) / 0.08);
  --ruri-tab-active-shadow: none;
  --ruri-tab-inactive-color: oklch(var(--ruri-primary-lch) / 0.5);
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

/* Bento Grid Layout & Asymmetric Spans */
.ruri-bento-item { position: relative; }
.ruri-bento-item::before { content: ''; position: absolute; inset: 0; background: radial-gradient(600px circle at var(--mouse-x, -1000px) var(--mouse-y, -1000px), rgba(var(--ruri-primary-rgb), 0.15), transparent 40%); pointer-events: none; z-index: 1; opacity: 0; transition: opacity 0.3s ease; border-radius: inherit; }
.ruri-bento-item:hover::before, .ruri-bento-item.ruri-mobile-hover::before { opacity: 1; }
.ruri-bento-item.ruri-mobile-hover::before { background: radial-gradient(600px circle at 50% 50%, rgba(var(--ruri-primary-rgb), 0.15), transparent 50%); }

@media (min-width: 768px) {
  .ruri-bento-item.md\\:col-span-2, .ruri-bento-item.col-span-2 { grid-column: span 2 / span 2; }
  .ruri-bento-item.md\\:col-span-3, .ruri-bento-item.col-span-3 { grid-column: span 3 / span 3; }
}

.ruri-nav-toggle { display: none !important; }
.ruri-nav-icon-close { display: none !important; }
body.nav-open .ruri-nav-icon-hamburger { display: none !important; }
body.nav-open .ruri-nav-icon-close { display: block !important; }

@media (max-width: 768px) {
  .ruri-nav-toggle { display: inline-flex !important; align-items: center; justify-content: center; }
}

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

.ruri-btn-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2rem;
  cursor: pointer;
  background: transparent;
  border: none;
  outline: none;
  padding: 0;
  clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
  transition: background 0.25s ease;
}

.ruri-btn-icon:hover, .ruri-btn-icon.ruri-mobile-hover { background: rgba(var(--ruri-primary-rgb), 0.12); }
.ruri-hex-corner { stroke: rgba(var(--ruri-primary-rgb), 0.65); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; transition: stroke 0.25s ease, opacity 0.25s ease, filter 0.25s ease; }
.ruri-hex-corner-tl, .ruri-hex-corner-bl, .ruri-hex-corner-r { opacity: 1; }
.ruri-hex-corner-tr, .ruri-hex-corner-br, .ruri-hex-corner-l { opacity: 0; }
.ruri-btn-icon:hover .ruri-hex-corner, .ruri-btn-icon:focus-visible .ruri-hex-corner, .ruri-btn-icon.ruri-mobile-hover .ruri-hex-corner { stroke: var(--ruri-primary); opacity: 1; filter: drop-shadow(0 0 2px rgba(var(--ruri-primary-rgb), 0.35)); }

.ruri-hex-list { position: relative; list-style: none; margin: 0; padding-left: 1.75rem; }
.ruri-hex-list::before { content: ''; position: absolute; top: 0.6rem; bottom: 0.6rem; left: 6px; width: 1px; background: linear-gradient(to bottom, rgba(var(--ruri-primary-rgb), 0.8) 0%, rgba(var(--ruri-primary-rgb), 0.3) 100%); box-shadow: 0 0 2px rgba(var(--ruri-primary-rgb), 0.25); pointer-events: none; z-index: 0; }

.ruri-hex-list-unordered::before { left: 6px; }
.ruri-hex-list-unordered > .ruri-hex-list-item::before { content: ''; position: absolute; left: -1.75rem; top: 0.45rem; width: 13px; height: 11.2px; background-color: var(--ruri-primary); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); box-shadow: 0 0 2px rgba(var(--ruri-primary-rgb), 0.25); z-index: 2; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease; }
.ruri-hex-list-unordered > .ruri-hex-list-item::after { content: ''; position: absolute; left: calc(-1.75rem + 1.8px); top: calc(0.45rem + 1.5px); width: 9.4px; height: 8.2px; background-color: var(--ruri-bg-void); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); z-index: 3; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1); }

.ruri-hex-list-ordered { counter-reset: ruri-list-counter; padding-left: 2.25rem; }
.ruri-hex-list-ordered::before { left: 10px; }
.ruri-hex-list-ordered > .ruri-hex-list-item { counter-increment: ruri-list-counter; }
.ruri-hex-list-ordered > .ruri-hex-list-item::before { content: ''; position: absolute; left: -2.25rem; top: 0.15rem; width: 20px; height: 17.3px; background-color: var(--ruri-primary); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); box-shadow: 0 0 6px rgba(var(--ruri-primary-rgb), 0.5); z-index: 2; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease; }
.ruri-hex-list-ordered > .ruri-hex-list-item::after { content: counter(ruri-list-counter); position: absolute; left: calc(-2.25rem + 1.5px); top: calc(0.15rem + 1.3px); width: 17px; height: 14.7px; display: flex; align-items: center; justify-content: center; font-family: 'Share Tech Mono', monospace; font-size: 0.65rem; font-weight: bold; color: var(--ruri-primary); background-color: var(--ruri-bg-void); clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); z-index: 3; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, color 0.2s ease; }

.ruri-hex-list-ordered .ruri-hex-list-unordered::before { left: 6px; }
.ruri-hex-list-unordered .ruri-hex-list-ordered::before { left: 10px; }

.ruri-slider-input { -webkit-appearance: none; appearance: none; background: transparent; cursor: pointer; touch-action: manipulation; }
.ruri-slider-input:focus { outline: none; }
.ruri-slider-input::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; margin-top: -7.5px; background-color: transparent; background-image: var(--ruri-slider-thumb-bg); background-repeat: no-repeat; background-size: contain; filter: drop-shadow(0 0 3px rgba(var(--ruri-primary-rgb), 0.5)); height: 17px; width: 20px; cursor: pointer; border: none; }
.ruri-slider-input::-moz-range-thumb { background-color: transparent; background-image: var(--ruri-slider-thumb-bg); background-repeat: no-repeat; background-size: contain; filter: drop-shadow(0 0 3px rgba(var(--ruri-primary-rgb), 0.5)); height: 17px; width: 20px; cursor: pointer; border: none; }
.ruri-slider-input::-webkit-slider-runnable-track { width: 100%; height: 2px; cursor: pointer; background: transparent; border: none; }
.ruri-slider-input::-moz-range-track { width: 100%; height: 2px; cursor: pointer; background: transparent; border: none; }

/* Ruri Table Component Preflights */
.ruri-table { width: 100%; text-align: left; border-collapse: collapse; font-family: monospace; font-size: 0.875rem; color: var(--ruri-text-main); }
.ruri-table th, .ruri-table td { padding: 0.75rem 1rem; }
.ruri-table th { font-weight: 600; color: var(--ruri-primary); text-transform: uppercase; letter-spacing: 0.05em; background: rgba(var(--ruri-primary-rgb), 0.05); border-bottom: 1px solid rgba(var(--ruri-primary-rgb), 0.3); }
.ruri-table td { border-bottom: 1px solid rgba(var(--ruri-primary-rgb), 0.1); }
.ruri-table tr { transition: background-color 0.2s ease; }
.ruri-table tr:hover { background-color: rgba(var(--ruri-primary-rgb), 0.1); color: var(--ruri-primary); }
.ruri-table-striped tbody tr:nth-child(even) { background-color: rgba(var(--ruri-primary-rgb), 0.04); }
.ruri-table-grid th, .ruri-table-grid td { border-right: 1px solid rgba(var(--ruri-primary-rgb), 0.15); }
.ruri-table-grid th:last-child, .ruri-table-grid td:last-child { border-right: none; }
.ruri-table-sticky thead { position: sticky; top: 0; z-index: 10; background: var(--ruri-bg-surface); backdrop-filter: blur(8px); box-shadow: 0 1px 0 rgba(var(--ruri-primary-rgb), 0.3); }
`
  }
]

export const ruriUnoSafelist = [
  'ruri-visible',
  'ruri-active-swap',
  'nav-open',
  'data-theme',
  'ruri-content'
]

export const ruriUnoPostprocess = (util: any) => {
  if (util.selector && util.selector.includes(':hover')) {
    // Duplicate any selector containing :hover to also trigger on .ruri-mobile-hover
    const mobileSelector = util.selector.replace(/:hover/g, '.ruri-mobile-hover')
    util.selector = `${util.selector}, ${mobileSelector}`
  }
}

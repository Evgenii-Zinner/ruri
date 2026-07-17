# **🌌 Ruri UI: Futuristic, Holographic Design System for the Modern Web**

**Version:** 1.0.0 (Production-Ready)  
**Last Updated:** July 18, 2026  
**Author:** Evgenii Zinner  
**Framework Stack:** Hono JSX, HTMX, UnoCSS  
**Aesthetic:** Cybernetic, Holographic, Server-First

---

## 📜 **Table of Contents**

1. [Core Philosophy &amp; Vision](#-core-philosophy--vision)
2. [Design Principles](#-design-principles)
3. [Technical Architecture](#-technical-architecture)
4. [Color System (OKLCH Engine)](#-color-system-oklch-engine)
5. [Animation &amp; Transitions](#-animation--transitions)
6. [Accessibility &amp; UX](#-accessibility--ux)
7. [Core Components](#-core-components)
8. [Layout &amp; Marketing Architecture](#-layout--marketing-architecture)
9. [UnoCSS Integration](#-unocss-integration)
10. [Getting Started](#-getting-started)
11. [Troubleshooting &amp; FAQ](#-troubleshooting--faq)

---

## 🎯 **Core Philosophy &amp; Vision**

Ruri UI is a **futuristic, holographic design system** built for **Hono JSX, HTMX, and UnoCSS**. It bridges the gap between **high-fidelity fictional interfaces (FUI)** and **production-grade web applications** by delivering:

- **Immersive, tactile sci-fi aesthetics** without sacrificing usability.
- **Server-first rendering** to minimize client-side overhead.
- **High-performance animations** and **accessible interactions** for real-world applications.

### **Why Ruri?**

Traditional FUI systems are often **heavy, impractical, and inaccessible**. Ruri solves this by:  
✅ **Prioritizing performance** (e.g., CSS `clip-path` over SVG for backgrounds).  
✅ **Leveraging modern web standards** (OKLCH, View Transitions, HTMX).  
✅ **Ensuring accessibility** (APCA contrast, keyboard navigation, reduced motion support).

---

## 🎨 **Design Principles**

### **1. Holographic Projection Aesthetics**

Ruri interfaces **behave like light projections**, with:

- **Perceptually uniform glow effects** (OKLCH color space).
- **Energy-saving idle states** (dimmed when inactive, glowing when focused).
- **Hybrid cybernetic geometry** (hard angles, notches, and clipped shapes).

#### **Visual Hierarchy Rules**


| Element | Idle State           | Active State (Hover/Focus)            |
| ------- | -------------------- | ------------------------------------- |
| Panels  | Dimmed, low contrast | Glowing (dark) / Shadowed (light)     |
| Buttons | Subtle border        | Scanning glow (dark) / Shadow (light) |
| Text    | Standard contrast    | Enhanced glow (dark) / Shadow (light) |


---

### **2. Hybrid VSC (Vector/Screen) System**

To avoid DOM bloat, Ruri uses a **hybrid rendering approach**:

- **Backgrounds:** CSS `clip-path` for instant, zero-overhead shapes.
- **Glowing Strokes:** Lightweight inline SVGs for dynamic borders and animations.

#### **Example: Panel Architecture**

```
+-------------------------------------+
|  .ruri-panel-wrapper                |
|  +-------------------------------+  |
|  |  .ruri-panel-bg                |  |
|  |  (clipped background)          |  |
|  +-------------------------------+  |
|  (drop-shadow: glow in dark,       |
|   shadow in light)                 |
+-------------------------------------+
```

**Why?**

- `clip-path` crops the background but **not the glow/shadow** (applied to the wrapper).
- **Hardware-accelerated** (`transform: translateZ(0)`) for smooth animations.

#### **Code Implementation**

```css
/* Core Ruri Panel Wrapper - NO clipping here, allows blur to bleed out */
.ruri-panel-wrapper {
  position: relative;
  z-index: 1;
  /* Hardware acceleration for the glow/shadow paint layer */
  transform: translateZ(0);
  will-change: filter;
  transition: filter 0.3s ease-out;
}

/* Dark Mode: Glowing Effect */
:root:not([data-theme="light"]) .ruri-panel-wrapper {
  filter: drop-shadow(0 0 4px rgba(var(--ruri-primary-rgb), 0.15));
}

:root:not([data-theme="light"]) .ruri-panel-wrapper:hover,
:root:not([data-theme="light"]) .ruri-panel-wrapper:focus-within {
  filter: drop-shadow(0 0 12px rgba(var(--ruri-primary-rgb), 0.6));
}

/* Light Mode: Subtle Shadow Effect */
[data-theme="light"] .ruri-panel-wrapper {
  filter: drop-shadow(0 0 4px rgba(var(--ruri-light-primary-rgb), 0.15));
}

[data-theme="light"] .ruri-panel-wrapper:hover,
[data-theme="light"] .ruri-panel-wrapper:focus-within {
  filter: drop-shadow(0 0 8px rgba(var(--ruri-light-primary-rgb), 0.3));
}

/* The actual panel background (performs the physical clipping) */
.ruri-panel-bg {
  width: 100%;
  height: 100%;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%);
  background: var(--ruri-void-bg);
  border: 1px solid rgba(var(--ruri-primary-rgb), 0.2);
}

/* Light Mode: Adjust border for visibility */
[data-theme="light"] .ruri-panel-bg {
  border: 1px solid rgba(var(--ruri-light-primary-rgb), 0.2);
}
```

---

## 🔧 **Technical Architecture**

### **1. Server-First Rendering**

- **Hono JSX** handles server-side rendering.
- **HTMX** manages dynamic updates (e.g., tabs, forms, SSE).
- **Client-side JS** is limited to:
  - Intersection observers (for animations).
  - Focus management (for accessibility).
  - Audio event delegation (opt-in).

### **2. Performance Optimizations**


| Technique               | Purpose                         | Example                                  |
| ----------------------- | ------------------------------- | ---------------------------------------- |
| CSS `clip-path`         | Zero-overhead shapes            | `clip-path: polygon(...)`                |
| Inline SVG              | Lightweight glowing borders     | `<svg><path stroke-dasharray.../></svg>` |
| `requestAnimationFrame` | Throttled animations            | Mouse-tracking in `<RuriBento>`          |
| `transform: translateX` | Hardware-accelerated animations | Button glow effects                      |
| View Transitions API    | Smooth DOM swaps                | Scoped to HTMX targets                   |


---

## 🎨 **Color System (OKLCH Engine)**

### **Why OKLCH?**

- **Perceptually uniform**: Adjusting lightness (`L`) in OKLCH appears **consistent** across all hues.
- **Better than HSL**: Avoids "muddy" colors when tweaking brightness.

### **Theme Tokens**

```css
:root {
  /* OKLCH: Lightness (0-1), Chroma (0-0.4), Hue (0-360) */
  --ruri-primary-h: 210;   /* Cyan/Blue */
  --ruri-warning-h: 70;    /* Amber */
  --ruri-danger-h: 25;     /* Crimson */
  --ruri-chroma: 0.25;
  --ruri-l: 0.55;          /* Default lightness */

  /* RGB Fallbacks (for drop-shadow, older browsers) */
  --ruri-primary-rgb: 0, 195, 255;
  --ruri-oled: #000000;
  --ruri-void-bg: var(--ruri-oled);

  /* Light Mode Tokens */
  --ruri-light-bg: #ffffff;
  --ruri-light-primary-rgb: 0, 100, 200; /* Darker variant for shadows */
}

/* Light Mode Overrides */
[data-theme="light"] {
  --ruri-void-bg: var(--ruri-light-bg);
  --ruri-primary-rgb: var(--ruri-light-primary-rgb);
}
```

### **Registered CSS Properties**

```css
@supports (background: oklch(0% 0 0)) {
  @property --ruri-l {
    syntax: '<number>';
    initial-value: 0.55;
    inherits: true;
  }
  :root {
    --ruri-primary: oklch(var(--ruri-l) var(--ruri-chroma) var(--ruri-primary-h));
  }
}

/* Fallback for unsupported browsers */
@supports not (background: oklch(0% 0 0)) {
  :root {
    --ruri-primary: rgb(var(--ruri-primary-rgb));
  }
}
```

### **Dynamic Lightness Example**

```css
.ruri-button {
  --ruri-l: 0.55; /* Idle */
  background: oklch(var(--ruri-l) var(--ruri-chroma) var(--ruri-primary-h));
  transition: --ruri-l 0.3s ease-out;
}

.ruri-button:hover {
  --ruri-l: 0.85; /* Active */
}
```

---

## 🌓 **Theme Toggle System**

To allow users to switch between **dark and light modes**, add the following:

### **HTML**

```html
<button id="theme-toggle" aria-label="Toggle theme">
  <span class="dark-icon">🌙</span>
  <span class="light-icon">☀️</span>
</button>
```

### **CSS**

```css
#theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

#theme-toggle .light-icon {
  display: none;
}

[data-theme="light"] #theme-toggle .dark-icon {
  display: none;
}

[data-theme="light"] #theme-toggle .light-icon {
  display: inline;
}
```

### **JavaScript**

```javascript
// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check for saved user preference or use system preference
const currentTheme = localStorage.getItem('theme') ||
                    (prefersDarkScheme.matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', currentTheme);

// Toggle function
function toggleTheme() {
  const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Apply toggle on button click
themeToggle.addEventListener('click', toggleTheme);
```

---

## 🎬 **Animation &amp; Transitions**

### **1. Zero-Leak Entrance Animations**

- **Server-side**: Hono injects `--stagger-idx` for each animated element.
- **Client-side**: `IntersectionObserver` triggers animations when elements enter the viewport.

#### **Example: Staggered List**

```jsx
// Hono JSX
export const StaggeredList = () => (
  <div class="ruri-anim-group">
    <div class="ruri-anim-target" style="--stagger-idx: 1;">System Log 01</div>
    <div class="ruri-anim-target" style="--stagger-idx: 2;">System Log 02</div>
  </div>
);
```

```css
.ruri-anim-target {
  opacity: 0;
  transform: translateY(10px);
}

@media (prefers-reduced-motion: no-preference) {
  .ruri-visible {
    animation: ruri-fade-up 0.4s cubic-bezier(0.1, 0.9, 0.2, 1) forwards;
    animation-delay: calc(var(--stagger-idx) * 50ms);
  }
}

@keyframes ruri-fade-up {
  to { opacity: 1; transform: translateY(0); }
}
```

```javascript
// Vanilla JS (runs once)
const ruriObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('ruri-visible');
      ruriObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Re-bind after HTMX swaps
document.addEventListener('htmx:load', (evt) => {
  const container = evt.detail.elt || document.body;
  container.querySelectorAll('.ruri-anim-target:not(.ruri-visible)').forEach(el => {
    ruriObserver.observe(el);
  });
});
```

### **2. HTMX View Transitions**

- **Scoped Transition Names**: Prevents collisions during rapid DOM mutations.
- **Cleanup**: Removes transition names after animation completes.

```javascript
document.addEventListener('htmx:beforeTransition', (evt) => {
  const target = evt.detail.target;
  if (target) target.style.viewTransitionName = 'ruri-active-swap';
});

document.addEventListener('htmx:afterSettle', (evt) => {
  const target = evt.detail.target;
  if (target) target.style.viewTransitionName = 'none';
});
```

---

## ♿ **Accessibility &amp; UX**

### **1. Contrast Compliance (APCA)**

- **WCAG 3.0 Draft Standard**: Ensures readable text on glowing backgrounds.
- **Test Tools**: Use [APCA Contrast Calculator](https://www.myndex.com/APCA/) to validate ratios.

### **2. Keyboard Navigation**

- **Roving Tabindex**: For complex widgets (e.g., tabs), a vanilla JS class manages focus.

#### **Example: Tabs**

```javascript
class RovingTabindex {
  constructor(tablist) {
    this.tabs = tablist.querySelectorAll('[role="tab"]');
    this.tablist = tablist;
    this.setup();
  }
  setup() {
    this.tabs.forEach(tab => {
      tab.addEventListener('keydown', (e) => this.handleKeydown(e, tab));
    });
  }
  handleKeydown(e, currentTab) {
    const { key } = e;
    const currentIndex = Array.from(this.tabs).indexOf(currentTab);
    let newIndex;

    switch (key) {
      case 'ArrowRight': newIndex = currentIndex + 1; break;
      case 'ArrowLeft': newIndex = currentIndex - 1; break;
      case 'Home': newIndex = 0; break;
      case 'End': newIndex = this.tabs.length - 1; break;
      default: return;
    }

    if (newIndex >= 0 && newIndex < this.tabs.length) {
      e.preventDefault();
      this.tabs[newIndex].focus();
    }
  }
}

// Initialize
document.querySelectorAll('[role="tablist"]').forEach(tablist => {
  new RovingTabindex(tablist);
});
```

### **3. Print Mode**

- **Inverts colors** for readability on paper.
- **Converts glows to solid borders**.

```css
@media print {
  :root {
    --ruri-void-bg: #ffffff;
    --ruri-primary: #000000;
  }
  .ruri-panel-bg {
    border: 1px solid #000000;
    filter: none;
  }
}
```

### **4. Audio Opt-In Protocol**

- **Persists across sessions**: Uses `localStorage` to remember user preferences.
- **Event Delegation**: Handles dynamic elements without manual listeners.

```javascript
// Global Audio Controller
document.body.addEventListener('mouseenter', (e) => {
  if (!localStorage.getItem('ruri-audio-enabled')) return;
  const target = e.target.closest('[data-ruri-sfx="hover"]');
  if (target) playSfx('hover');
}, true);

document.body.addEventListener('click', (e) => {
  if (!localStorage.getItem('ruri-audio-enabled')) return;
  const target = e.target.closest('[data-ruri-sfx="click"]');
  if (target) playSfx('click');
});

// Singleton AudioContext
let audioContext;
function playSfx(type) {
  try {
    if (!audioContext) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioContext = new AudioContext();
    }

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = type === 'click' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(type === 'click' ? 1000 : 600, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.06);

    gain.gain.setValueAtTime(0.04, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.06);

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();
    osc.stop(audioContext.currentTime + 0.06);
  } catch (err) {
    console.warn("Audio playback blocked or unsupported:", err);
  }
}
```

---

## 🧩 **Core Components**

### **Base UI Elements**


| Component       | Description                                 | Key Features                                                              |
| --------------- | ------------------------------------------- | ------------------------------------------------------------------------- |
| `<RuriPanel>`   | Glassmorphic backdrop with clipped corners. | CSS `clip-path`, outer glow/shadow, hardware-accelerated.                 |
| `<RuriButton>`  | HTMX-ready button with cybernetic effects.  | Hover jitter, scanning glow (dark) / shadow (light), native HTMX support. |
| `<RuriTabs>`    | Server-side state tabs.                     | HTMX swaps, roving tabindex, keyboard nav.                                |
| `<RuriContent>` | Prose wrapper with minimal eye strain.      | Glowing blockquotes (dark) / Shadowed (light), tactile code readouts.     |


### **Marketing &amp; Layout**


| Component            | Description                                      | Key Features                                                               |
| -------------------- | ------------------------------------------------ | -------------------------------------------------------------------------- |
| `<RuriNav>`          | Sticky top-navigation HUD.                       | HTMX class-swapping, scoped View Transitions.                              |
| `<RuriHero>`         | Typographic display with parallax grids.         | "Mission Briefing" styling.                                                |
| `<RuriBento>`        | Asymmetrical grid with mouse-tracking gradients. | Throttled `requestAnimationFrame`, notched tiles.                          |
| `<RuriFeatures>`     | Grid of tactical icons.                          | OKLCH burst on hover, sibling dimming.                                     |
| `<RuriMetrics>`      | Real-time numerical readouts.                    | HTMX SSE, `<ruri-ticker>` Web Component.                                   |
| `<RuriPricing>`      | Tiered "Access Level" cards.                     | Double-notched clipping, pulsing glow/shadow.                              |
| `<RuriSocialProof>`  | Monochrome terminal-style logos.                 | OKLCH color mapping on hover.                                              |
| `<RuriTestimonials>` | Glassmorphic dialogue panels.                    | SVG verified badges, scroll-intersect animations.                          |
| `<RuriTeam>`         | Hexagonal/notched avatar portraits.              | HUD overlay on hover.                                                      |
| `<RuriFAQ>`          | Zero-JS accordions.                              | Native `<details>`, cybernetic chevron.                                    |
| `<RuriCTA>`          | High-energy call-to-action.                      | Pulsing SVG border, scanning laser line.                                   |
| `<RuriBlog>`         | Minimalist data-logs.                            | Terminal-style typography, star-dates.                                     |
| `<RuriContact>`      | Command-line-style form inputs.                  | Glowing bottom borders (dark) / Shadowed (light), native HTML5 validation. |
| `<RuriFooter>`       | Bottom-anchored terminal readout.                | Diagnostic bar, status lights.                                             |


---

### **Component Deep Dives**

#### **1. `<RuriButton>`**

- **Features**:
  - **HTMX Support**: Native `hx-post`, `hx-target` attributes.
  - **Cybernetic Jitter**: Subtle text animation on hover (opt-in).
  - **Scanning Glow/Shadow**: CSS `linear-gradient` mask for dynamic light/dark effects.

```css
.ruri-button {
  position: relative;
  background: oklch(var(--ruri-l) var(--ruri-chroma) var(--ruri-primary-h));
  border: none;
  padding: 0.75rem 1.5rem;
  color: white;
  font-family: 'Inter', sans-serif;
  cursor: pointer;
  overflow: hidden;
  transition: --ruri-l 0.3s ease-out;
}

/* Dark Mode: Glowing Button */
:root:not([data-theme="light"]) .ruri-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transform: translateX(-100%);
  transition: transform 0.5s ease-out;
}

:root:not([data-theme="light"]) .ruri-button:hover::before {
  transform: translateX(100%);
}

/* Light Mode: Shadowed Button */
[data-theme="light"] .ruri-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(0, 0, 0, 0.1),
    transparent
  );
  transform: translateX(-100%);
  transition: transform 0.5s ease-out;
}

[data-theme="light"] .ruri-button:hover::before {
  transform: translateX(100%);
}

.ruri-button:hover {
  --ruri-l: 0.85;
}

/* Jitter Effect (opt-in) */
.ruri-button.jitter:hover span {
  animation: ruri-jitter 0.1s infinite alternate;
}

@keyframes ruri-jitter {
  to { transform: translateX(1px); }
}
```

---

#### **2. `<RuriBento>`**

- **Features**:
  - **Asymmetrical Grid**: Notched tiles for a cybernetic look.
  - **Mouse-Tracking Gradients**: Dynamic radial gradients based on cursor position.

```javascript
let ruriTicking = false;
const bentoGrid = document.querySelector('.ruri-bento-grid');

if (bentoGrid) {
  bentoGrid.addEventListener('mousemove', (e) => {
    if (!ruriTicking) {
      requestAnimationFrame(() => {
        const item = e.target.closest('.ruri-bento-item');
        if (item) {
          const rect = item.getBoundingClientRect();
          item.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
          item.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        }
        ruriTicking = false;
      });
      ruriTicking = true;
    }
  });
}
```

```css
.ruri-bento-item {
  position: relative;
  background: var(--ruri-void-bg);
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);
  transition: background 0.3s ease-out;
}

/* Dark Mode: Glowing Gradient */
:root:not([data-theme="light"]) .ruri-bento-item {
  background: radial-gradient(
    circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    rgba(var(--ruri-primary-rgb), 0.1) 0%,
    transparent 50%
  );
}

/* Light Mode: Shadowed Gradient */
[data-theme="light"] .ruri-bento-item {
  background: radial-gradient(
    circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    rgba(var(--ruri-light-primary-rgb), 0.05) 0%,
    transparent 50%
  );
}
```

---

#### **3. `<RuriMetrics>`**

- **Features**:
  - **Real-Time Updates**: HTMX SSE for live data.
  - **Combination Lock Ticker**: Smooth number interpolation.

```html
<!-- Requires: <script src="https://unpkg.com/htmx.org/dist/ext/sse.js"></script> -->
<div hx-ext="sse" sse-connect="/api/metrics" sse-swap="active-users" hx-swap-oob="true">
  <ruri-ticker value="0" id="active-users"></ruri-ticker>
</div>
```

```javascript
// Web Component: <ruri-ticker>
class RuriTicker extends HTMLElement {
  constructor() {
    super();
    this.value = parseInt(this.getAttribute('value')) || 0;
    this.target = this.value;
    this.duration = 1000; // Animation duration in ms
    this.startTime = null;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<span>${this.value}</span>`;
  }

  static get observedAttributes() { return ['value']; }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'value') {
      this.target = parseInt(newValue);
      this.startAnimation();
    }
  }

  startAnimation() {
    this.startTime = performance.now();
    requestAnimationFrame(this.animate.bind(this));
  }

  animate(currentTime) {
    const elapsed = currentTime - this.startTime;
    const progress = Math.min(elapsed / this.duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3); // Cubic easing

    const currentValue = Math.floor(
      this.value + (this.target - this.value) * easedProgress
    );

    this.shadowRoot.querySelector('span').textContent = currentValue;

    if (progress < 1) {
      requestAnimationFrame(this.animate.bind(this));
    } else {
      this.value = this.target;
    }
  }
}

customElements.define('ruri-ticker', RuriTicker);
```

---

## 🏗️ **Layout &amp; Marketing Architecture**

### **1. `<RuriNav>`**

- **Sticky HUD**: Top-anchored navigation.
- **Mobile Drawer**: HTMX class-swapping + scoped View Transitions.

```html
<nav class="ruri-nav">
  <button class="ruri-nav-toggle" hx-post="/toggle-nav" hx-target="body" hx-swap="outerHTML">
    ☰
  </button>
  <div class="ruri-nav-links">
    <a href="/">Home</a>
    <a href="/features">Features</a>
    <a href="/pricing">Pricing</a>
  </div>
</nav>
```

```css
.ruri-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(var(--ruri-primary-rgb), 0.1);
  backdrop-filter: blur(10px);
  padding: 1rem;
}

.ruri-nav-toggle {
  display: none; /* Hidden on desktop */
}

@media (max-width: 768px) {
  .ruri-nav-toggle {
    display: block;
  }
  .ruri-nav-links {
    display: none;
  }
  body.nav-open .ruri-nav-links {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--ruri-void-bg);
    view-transition-name: ruri-nav-drawer;
  }
}
```

---

### **2. `<RuriHero>`**

- **Parallax Grids**: Floating background grids for depth.
- **Mission Briefing Styling**: Typographic focus on value propositions.

```html
<section class="ruri-hero">
  <div class="ruri-hero-grid"></div>
  <h1 class="ruri-glow-text">Mission Briefing: Build the Future</h1>
  <p>Deploy holographic interfaces with zero overhead.</p>
</section>
```

```css
.ruri-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
  overflow: hidden;
}

.ruri-hero-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    linear-gradient(rgba(var(--ruri-primary-rgb), 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(var(--ruri-primary-rgb), 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
  z-index: -1;
  animation: ruri-grid-move 20s linear infinite;
}

@keyframes ruri-grid-move {
  0% { transform: translate(0, 0); }
  100% { transform: translate(50px, 50px); }
}

/* Dark Mode: Glowing Text */
:root:not([data-theme="light"]) .ruri-glow-text {
  color: var(--ruri-primary);
  text-shadow: 0 0 8px rgba(var(--ruri-primary-rgb), 0.6);
}

/* Light Mode: Shadowed Text */
[data-theme="light"] .ruri-glow-text {
  color: var(--ruri-light-primary-rgb);
  text-shadow: 0 0 4px rgba(var(--ruri-light-primary-rgb), 0.3);
}
```

---

## 📦 **UnoCSS Integration**

### **Configuration**

```javascript
// uno.config.js
import { defineConfig, presetUno } from 'unocss';

export default defineConfig({
  presets: [presetUno()],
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
});
```

---

## 🚀 **Getting Started**

### **1. Installation**

#### **Prerequisites**

- Node.js 18+
- Hono JSX
- HTMX
- UnoCSS

#### **Setup**

1. **Install Dependencies**:
  ```bash
   npm install hono htmx.org unocss
  ```
2. **Configure UnoCSS**:
  - Add the `uno.config.js` (see [UnoCSS Integration](#-unocss-integration)).
  - Include UnoCSS in your build pipeline (e.g., Vite, Next.js).
3. **Add Ruri CSS**:
  - Include the **base styles** (e.g., `:root` variables, `clip-path` rules) in your global CSS file.
  - Example:
    ```html
    <link rel="stylesheet" href="/styles/ruri.css">
    ```
4. **Integrate HTMX**:
  - Add HTMX and the SSE extension to your HTML:
  - Configure HTMX for your backend (e.g., Hono):
    ```javascript
    // Hono example
    import { Hono } from 'hono';
    const app = new Hono();
    app.get('/', (c) => c.html('<div hx-get="/data" hx-trigger="load">Load Data</div>'));
    ```

### **2. Basic Example**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ruri UI Demo</title>
  <link rel="stylesheet" href="/styles/ruri.css">
  <script src="https://unpkg.com/htmx.org@1.9.10"></script>
  <script src="https://unpkg.com/htmx.org/dist/ext/sse.js"></script>
</head>
<body class="bg-ruriVoid text-white" data-theme="dark">
  <button id="theme-toggle" aria-label="Toggle theme">
    <span class="dark-icon">🌙</span>
    <span class="light-icon">☀️</span>
  </button>

  <nav class="ruri-nav">
    <a href="/" class="ruri-glow-text">Home</a>
  </nav>

  <main class="p-8">
    <h1 class="ruri-glow-text text-4xl mb-4">Welcome to Ruri UI</h1>
    <button class="ruri-button" hx-post="/click" hx-swap="outerHTML">
      Click Me
    </button>
  </main>

  <script>
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    // Check for saved user preference or use system preference
    const currentTheme = localStorage.getItem('theme') ||
                        (prefersDarkScheme.matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);

    // Toggle function
    function toggleTheme() {
      const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    }

    // Apply toggle on button click
    themeToggle.addEventListener('click', toggleTheme);

    // Initialize Ruri JS (e.g., IntersectionObserver, audio)
    document.addEventListener('DOMContentLoaded', () => {
      // Example: Enable audio (persists across sessions)
      localStorage.setItem('ruri-audio-enabled', 'true');
    });
  </script>
</body>
</html>
```

---

## ❓ **Troubleshooting &amp; FAQ**

### **1. Common Issues**


| Issue                            | Solution                                                                   |
| -------------------------------- | -------------------------------------------------------------------------- |
| Glow effects not visible         | Ensure `--ruri-primary-rgb` is defined and browser supports `drop-shadow`. |
| Animations not triggering        | Check if `IntersectionObserver` is supported. Add polyfill if needed.      |
| HTMX swaps not working           | Verify server endpoints and HTMX attributes (e.g., `hx-post`).             |
| OKLCH colors not rendering       | Use `@supports` fallbacks or pre-compile to RGB.                           |
| Mobile menu not opening          | Ensure HTMX class-swapping is configured for the nav toggle.               |
| Dynamic classes purged by UnoCSS | Add classes to `safelist` in `uno.config.js`.                              |


### **2. Browser Support (2026)**


| Feature              | Chrome | Firefox | Safari | Edge |
| -------------------- | ------ | ------- | ------ | ---- |
| CSS `clip-path`      | ✅      | ✅       | ✅      | ✅    |
| OKLCH                | ✅      | ✅       | ✅      | ✅    |
| View Transitions API | ✅      | ✅       | ✅      | ✅    |
| HTMX                 | ✅      | ✅       | ✅      | ✅    |
| `@property` (CSS)    | ✅      | ✅       | ✅      | ✅    |
| SSE (HTMX Extension) | ✅      | ✅       | ✅      | ✅    |


**Workarounds**:

- **Older Browsers**: Polyfill `IntersectionObserver` and `requestAnimationFrame`.

### **3. Performance Tips**

- **Minimize SVG Usage**: Use CSS `clip-path` for backgrounds; reserve SVG for glowing borders.
- **Throttle Animations**: Use `requestAnimationFrame` for mouse-tracking (e.g., `<RuriBento>`).
- **Debounce HTMX Events**: Avoid rapid DOM updates with `hx-trigger="every 500ms"`.
- **Lazy-Load Non-Critical JS**: Defer audio initialization until user interaction.
- **Hardware Acceleration**: Use `transform: translateX()` instead of `left` for animations.

### **4. Accessibility Checklist**

- [ ] **Contrast**: Validate with [APCA Contrast Calculator](https://www.myndex.com/APCA/).
- [ ] **Keyboard Navigation**: Test with `Tab`, `Shift+Tab`, and arrow keys.
- [ ] **Screen Reader**: Verify announcements in NVDA/VoiceOver.
- [ ] **Reduced Motion**: Test with `prefers-reduced-motion: reduce`.
- [ ] **Focus Styles**: Ensure visible focus indicators for all interactive elements.
- [ ] **Persistent Preferences**: Use `localStorage` for user preferences like audio toggles.

---

## 📌 **Changelog**


| Version | Date       | Changes                                                                                                          |
| ------- | ---------- | ---------------------------------------------------------------------------------------------------------------- |
| 1.0.0   | 2026-07-18 | Initial production-ready release. Fixed rendering bugs, HTMX lifecycle mismatches, and audio performance issues. |


---

## 🤝 **Contributing**

Ruri UI is designed for **collaboration**. To contribute:

1. **Fork the repository** (if open-sourced).
2. **Submit issues** for bugs or feature requests.
3. **Propose PRs** with improvements (e.g., new components, performance optimizations).

---

## 📄 **License**

MIT License. Free for personal and commercial use.
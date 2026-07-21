# **🚀 Ruri UI: Implementation Plan &amp; Backlog**

**Goal:** Build a **production-ready, dual-mode (light/dark) holographic design system** using Hono JSX, HTMX, and UnoCSS.

**Approach:** Incremental, modular development with **clear milestones** and **actionable tasks**.

---

## 📌 **Phases Overview**


| Phase                              | Objective                                                              | Deliverables                                             | Estimated Time |
| ---------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------- | -------------- |
| **0: Setup**                       | Project scaffolding, tooling, and base styles.                         | Dev environment, UnoCSS config, base HTML/CSS.           | 1-2 days       |
| **1: Core Foundation**             | Implement the **base panel, text, and button** with dual-mode support. | Working panel, text, and button components.              | 2-3 days       |
| **2: Theme System**                | Add **theme toggle** and refine dual-mode logic.                       | Theme switcher, light/dark mode CSS.                     | 1-2 days       |
| **3: Core Components**             | Build **navigation, hero, and bento grid**.                            | `<RuriNav>`, `<RuriHero>`, `<RuriBento>`.                | 3-4 days       |
| **4: Advanced Components**         | Add **metrics, tabs, FAQ, and CTA**.                                   | `<RuriMetrics>`, `<RuriTabs>`, `<RuriFAQ>`, `<RuriCTA>`. | 3-4 days       |
| **5: Accessibility &amp; UX**      | Audit and refine **a11y, keyboard nav, and print mode**.               | APCA-compliant contrast, keyboard support.               | 2-3 days       |
| **6: Performance Optimization**    | Benchmark and optimize **animations, HTMX, and CSS**.                  | Lighthouse scores, throttled animations.                 | 2 days         |
| **7: Documentation &amp; Testing** | Finalize **docs, examples, and cross-browser testing**.                | Full documentation, BrowserStack tests.                  | 2-3 days       |


---

## 📋 **Detailed Backlog**

---

### **📂 Phase 0: Setup**

**Objective:** Set up the development environment, tooling, and base styles.

#### **Tasks:**

- [x] **Initialize Project**
  - [x] Create a new project directory (`ruri-ui`).
  - [x] Set up `package.json` with dependencies:
    ```bash
    npm init -y
    npm install hono htmx.org unocss @unocss/cli
    ```
  - [x] Add a basic `index.html` with HTMX and UnoCSS scripts.

- [x] **Configure UnoCSS**
  - [x] Create `uno.config.js` with Ruri-specific presets (see [UnoCSS Integration](#unocss-integration)).
  - [x] Add `safelist` for dynamic classes (e.g., `ruri-visible`, `data-theme`).
  - [x] Test UnoCSS with a simple class (e.g., `bg-ruriVoid`).

- [x] **Base Styles**
  - [x] Create `/styles/ruri.css` with:
    - `:root` variables for OKLCH and RGB fallbacks.
    - Light/dark mode tokens (e.g., `--ruri-light-bg`).
    - Base reset styles (e.g., `box-sizing: border-box`).

- [x] **Dev Server**
  - [x] Set up a local dev server (e.g., Vite, Next.js, or Hono’s built-in server).
  - [x] Verify HTMX and UnoCSS are loading correctly.

#### **Deliverables:**

- A working `index.html` with UnoCSS and HTMX.
- Base CSS variables and reset styles.
- Local dev server for testing.

---

### **🎨 Phase 1: Core Foundation**

**Objective:** Implement the **base panel, text, and button** with dual-mode (light/dark) support, and establish backend structure.

#### **Tasks:**

- [x] **Backend Structure Setup**
  - [x] Create `src/routes` directory for Hono route handlers.
  - [x] Create `src/components` directory for JSX components.

- [x] **`<RuriPanel>` Component**
  - [x] Create a **clipped panel** with `clip-path` and `drop-shadow` effects.
  - [x] Add dual-mode support:
    - [x] **Dark mode:** Glowing `drop-shadow` (light colors).
    - [x] **Light mode:** Subtle `drop-shadow` (dark colors).
  - [x] Test responsiveness and visual consistency.

- [x] **`<RuriText>` Component**
  - [x] Style headings and paragraphs with **OKLCH-based colors**.
  - [x] Add `ruri-glow-text` (dark) and `ruri-shadow-text` (light) classes.
  - [x] Ensure readability in both modes.

- [x] **`<RuriButton>` Component**
  - [x] Implement the **scanning glow effect** (dark) and **shadow effect** (light).
  - [x] Use `transform: translateX()` for hardware-accelerated animations.
  - [x] Add HTMX support (e.g., `hx-post`, `hx-target`).
  - [x] Include opt-in **cybernetic jitter** effect.

- [x] **Dual-Mode Testing**
  - [x] Manually test panel, text, and button in **both light and dark modes**.
  - [x] Verify `drop-shadow` and `clip-path` work as expected.

#### **Code Examples:**

```html
<!-- Example: Panel + Button -->
<div class="ruri-panel-wrapper">
  <div class="ruri-panel-bg">
    <h2 class="ruri-glow-text">Welcome to Ruri UI</h2>
    <button class="ruri-button" hx-post="/click" hx-swap="outerHTML">
      Click Me
    </button>
  </div>
</div>
```

```css
/* Dual-Mode Panel */
.ruri-panel-wrapper {
  position: relative;
  z-index: 1;
  transform: translateZ(0);
  will-change: filter;
  transition: filter 0.3s ease-out;
}

:root:not([data-theme="light"]) .ruri-panel-wrapper {
  filter: drop-shadow(0 0 4px rgba(var(--ruri-primary-rgb), 0.15));
}

[data-theme="light"] .ruri-panel-wrapper {
  filter: drop-shadow(0 0 4px rgba(var(--ruri-light-primary-rgb), 0.15));
}

/* Dual-Mode Text */
:root:not([data-theme="light"]) .ruri-glow-text {
  text-shadow: 0 0 8px rgba(var(--ruri-primary-rgb), 0.6);
}

[data-theme="light"] .ruri-shadow-text {
  text-shadow: 0 0 4px rgba(var(--ruri-light-primary-rgb), 0.3);
}
```

#### **Deliverables:**

- Working `<RuriPanel>`, `<RuriText>`, and `<RuriButton>` components.
- Dual-mode (light/dark) support for all core elements.
- Manual testing confirmation.

---

### **🌓 Phase 2: Theme System**

**Objective:** Implement a **theme toggle** and refine dual-mode logic.

#### **Tasks:**

- [x] **Theme Toggle Button**
  - [x] Add a button with **🌙/☀️ icons** to switch themes.
  - [x] Use `localStorage` to persist user preference.
  - [x] Respect `prefers-color-scheme` for initial theme.

- [x] **CSS Variables for Themes**
  - [x] Define `--ruri-light-bg`, `--ruri-light-primary-rgb`, etc.
  - [x] Override `:root` variables in `[data-theme="light"]`.

- [x] **JavaScript Logic**
  - [x] Add `toggleTheme()` function to switch between `light` and `dark`.
  - [x] Apply theme on page load (check `localStorage` and system preference).

- [x] **Test Theme Switching**
  - [x] Verify all components adapt to theme changes.
  - [x] Test persistence across page reloads.

#### **Code Examples:**

```html
<button id="theme-toggle" aria-label="Toggle theme">
  <span class="dark-icon">🌙</span>
  <span class="light-icon">☀️</span>
</button>
```

```javascript
// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

const currentTheme = localStorage.getItem('theme') ||
                    (prefersDarkScheme.matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', currentTheme);

function toggleTheme() {
  const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

themeToggle.addEventListener('click', toggleTheme);
```

#### **Deliverables:**

- Functional theme toggle with persistence.
- All components adapt to light/dark modes.

---

### **🧩 Phase 3: Core Components**

**Objective:** Build **navigation, hero, and bento grid** components.

#### **Tasks:**

- [x] **`<RuriNav>` Component**
  - [x] Implement a **sticky navigation HUD** with `backdrop-filter`.
  - [x] Add **mobile drawer** with HTMX class-swapping.
  - [x] Test responsiveness and View Transitions.

- [x] **`<RuriHero>` Component**
  - [x] Create a **full-height hero section** with parallax grids.
  - [x] Add **glowing/shadowed text** for the "Mission Briefing" heading.
  - [x] Ensure background grids animate smoothly.

- [x] **`<RuriBento>` Component**
  - [x] Build an **asymmetrical grid** with notched tiles.
  - [x] Implement **mouse-tracking gradients** (throttled with `requestAnimationFrame`).
  - [x] Test performance on low-end devices.

#### **Code Examples:**

```html
<!-- RuriNav -->
<nav class="ruri-nav">
  <button class="ruri-nav-toggle" hx-post="/toggle-nav" hx-target="body" hx-swap="outerHTML">
    ☰
  </button>
  <div class="ruri-nav-links">
    <a href="/">Home</a>
    <a href="/features">Features</a>
  </div>
</nav>
```

```css
/* RuriHero */
.ruri-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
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
  animation: ruri-grid-move 20s linear infinite;
}
```

#### **Deliverables:**

- Working `<RuriNav>`, `<RuriHero>`, and `<RuriBento>` components.
- Mouse-tracking and parallax effects optimized.

---

### **🔌 Phase 4: Advanced Components**

**Objective:** Add **metrics, tabs, FAQ, and CTA** components.

#### **Tasks:**

- [x] **`<RuriMetrics>` Component**
  - [x] Implement **real-time numerical readouts** with HTMX SSE.
  - [x] Add `<ruri-ticker>` Web Component for smooth number transitions.
  - [x] Add `aria-live` regions for screen reader announcements.

- [x] **`<RuriTabs>` Component**
  - [x] Build **server-side state tabs** with Hono + HTMX.
  - [x] Add **roving tabindex** and ARIA selected states for keyboard navigation.

- [x] **`<RuriFAQ>` Component**
  - [x] Use native `<details>` and `<summary>` for zero-JS accordions.
  - [x] Add **cybernetic chevron** rotation on expand.

- [x] **`<RuriCTA>` Component**
  - [x] Create a **high-energy CTA** with pulsing SVG border.
  - [x] Add **scanning laser line** effect.

#### **Code Examples:**

```html
<!-- RuriMetrics -->
<div hx-ext="sse" sse-connect="/api/metrics" sse-swap="active-users" hx-swap-oob="true">
  <ruri-ticker value="0" id="active-users"></ruri-ticker>
</div>
```

```html
<!-- RuriTabs -->
<div role="tablist" class="ruri-tabs">
  <button role="tab" aria-selected="true">Tab 1</button>
  <button role="tab" aria-selected="false">Tab 2</button>
</div>
```

#### **Deliverables:**

- Working `<RuriMetrics>`, `<RuriTabs>`, `<RuriFAQ>`, and `<RuriCTA>` components.
- Accessible keyboard navigation and ARIA state management fully functional.

---

### **♿ Phase 5: Accessibility Audit & UX Polish**

**Objective:** Audit the implemented components for **accessibility, screen reader support, and print mode**.

#### **Tasks:**

- [x] **Contrast Audit**
  - [x] Validate all components with [APCA Contrast Calculator](https://www.myndex.com/APCA/).
  - [x] Adjust colors for **WCAG 3.0 compliance** if needed.

- [x] **Screen Reader & Keyboard Testing**
  - [x] Verify focus styles and keyboard trap prevention across all interactive elements.
  - [x] Test announcements in **NVDA** (Windows) and **VoiceOver** (macOS).

- [x] **Print Mode**
  - [x] Test `@media print` styles for all components.
  - [x] Ensure **inverted colors** and **solid borders** render correctly.

  - [x] Test with `prefers-reduced-motion: reduce`.
  - [x] Add a **global toggle** for animations (stored in `localStorage`).

#### **Deliverables:**

- APCA-compliant contrast ratios.
- Full keyboard and screen reader support.
- Print-optimized styles.

---

### **⚡ Phase 6: Performance Optimization**

**Objective:** Benchmark and optimize **animations, HTMX, and CSS**.

#### **Tasks:**

- [x] **Lighthouse Audit**
  - [x] Run **Lighthouse** to identify performance bottlenecks.
  - [x] Aim for **90+ scores** in Performance, Accessibility, and Best Practices.

- [x] **Animation Optimization**
  - [x] Replace `left`/`top` animations with `transform: translate()`.
  - [x] Throttle `mousemove` events with `requestAnimationFrame`.

- [x] **HTMX Optimization**
  - [x] Debounce rapid HTMX swaps (e.g., `hx-trigger="every 500ms"`).
  - [x] Use **scoped View Transitions** to avoid global collisions.

- [x] **CSS Optimization**
  - [x] Minimize complex `clip-path` polygons.
  - [x] Inline critical SVGs and lazy-load non-critical assets.

- [x] **Bundle Analysis**
  - [x] Use **`@unocss/cli`** to purge unused styles.
  - [x] Check bundle size with **`rollup-plugin-visualizer`**.

#### **Deliverables:**

- Lighthouse scores ≥ 90.
- Optimized animations and HTMX swaps.
- Minimal bundle size.

---

### **📚 Phase 7: Documentation &amp; Testing**

**Objective:** Finalize **documentation, examples, and cross-browser testing**.

#### **Tasks:**

- [x] **Documentation**
  - [x] Write **getting started** guide with setup instructions.
  - [x] Add **component usage examples** (e.g., `<RuriButton>` with HTMX).
  - [x] Include **troubleshooting** and **FAQ** sections.

- [x] **Cross-Browser Testing**
  - [x] Test in **Chrome, Firefox, Safari, Edge** (latest versions).
  - [ ] Use **BrowserStack** or **LambdaTest** for older browsers.
  - [x] Verify **CSS `clip-path`**, **OKLCH**, and **View Transitions** support.

- [ ] **User Testing**
  - [ ] Gather feedback from **designers and developers**.
  - [ ] Test on **mobile devices** (iOS/Android).

- [ ] **Final Polish**
  - [ ] Fix any **visual bugs** or **edge cases**.
  - [ ] Ensure **consistent styling** across all components.

#### **Deliverables:**

- Complete documentation (Markdown or hosted site).
- Cross-browser compatibility confirmed.
- User feedback incorporated.

---

## 🎯 **Success Criteria**

- **Phase 1 (Core Foundation):**
  - [x] `<RuriPanel>`, `<RuriText>`, and `<RuriButton>` work in both light/dark modes.
  - [x] Manual testing confirms visual consistency.
- **Phase 2 (Theme System):**
  - [x] Theme toggle persists across sessions.
  - [x] All components adapt to theme changes.
- **Phase 3 (Core Components):**
  - [x] `<RuriNav>`, `<RuriHero>`, and `<RuriBento>` are fully functional.
  - [x] Mouse-tracking and parallax effects are smooth.
- **Phase 4 (Advanced Components):**
  - [x] `<RuriMetrics>`, `<RuriTabs>`, `<RuriFAQ>`, and `<RuriCTA>` work as expected.
  - [x] HTMX SSE and keyboard navigation are fully functional.
- **Phase 5 (Accessibility &amp; UX):**
  - [x] APCA contrast compliance confirmed.
  - [x] Keyboard and screen reader support verified.
- **Phase 6 (Performance Optimization):**
  - [x] Lighthouse scores ≥ 90.
  - [x] Animations and HTMX swaps are optimized.
- **Phase 7 (Documentation &amp; Testing):**
  - [x] Documentation is complete and accurate.
  - [ ] Cross-browser compatibility confirmed.

---

## 🛠 **Tools &amp; Resources**


| Tool                         | Purpose                  | Link                                              |
| ---------------------------- | ------------------------ | ------------------------------------------------- |
| **UnoCSS**                   | Atomic CSS framework     | [unocss.dev](https://unocss.dev/)                 |
| **HTMX**                     | Dynamic HTML updates     | [htmx.org](https://htmx.org/)                     |
| **Hono**                     | Fast web framework       | [hono.dev](https://hono.dev/)                     |
| **APCA Contrast Calculator** | Accessibility compliance | [myndex.com/APCA](https://www.myndex.com/APCA/)   |
| **Lighthouse**               | Performance auditing     | Built into Chrome DevTools                        |
| **BrowserStack**             | Cross-browser testing    | [browserstack.com](https://www.browserstack.com/) |


---

## 📝 **Notes &amp; Dependencies**

- **Dependencies:**
  - `hono`, `htmx.org`, `unocss`, `@unocss/cli`.
- **Browser Support:**
  - Targets **modern browsers** (Chrome, Firefox, Safari, Edge).
  - Polyfills for older browsers (e.g., `IntersectionObserver`).
- **Design System:**
  - Follows **OKLCH color space** and **APCA contrast standards**.
  - Uses **CSS `clip-path`** and **SVG** for performance.

---

## 🔄 **Iteration &amp; Feedback**

- **Review Phases:** After each phase, review the implementation with stakeholders.
- **Feedback Loop:** Incorporate feedback before moving to the next phase.
- **Adjust Timeline:** Update dates based on progress and blockers.

---

**Next Steps:**  
Start with **Phase 0: Setup** and **Phase 1: Core Foundation** to establish the base. Once the panel, text, and button are working in both modes, proceed to **Phase 2: Theme System**.

---

## 📋 **Future Backlog: Missing Primitives (Kiwi UI Parity)**

To match the functional parity of a standard UI kit like Kiwi UI while retaining Ruri's high-fidelity sci-fi aesthetic, the following atomic primitives are backlog candidates:

### **Control Panels (Action & Inputs)**
- [X] **`<RuriInput>`**: Inline text input styled as command-line entry.
- [X] **`<RuriTextarea>`**: Text area box for larger console logs.
- [X] **`<RuriCheckbox>`**: Notched checkbox grid that fills with a crosshair (`+` or `x`).
- [X] **`<RuriSwitch>`**: Tactical toggle flips (`[ ON / OFF ]`).
- [X] **`<RuriSlider>`**: Calibration slider indicators for levels and thresholds.

### **Data Scaffolding (Structure & Layout)**
- [X] **`<RuriTable>`**: Matrix telemetry grids for listing system states and files.
- [X] **`<RuriSeparator>`**: Notched divider lines (`---[ SECTION ]---`).
- [X] **`<RuriFooter>`**: Bottom diagnostic console bar with grid indicators.

### **Alerts & Disclosure (Readouts)**
- [X] **`<RuriBadge>`**: Glowing status tags (`[ SYS.OK ]`, `[ WARN.03 ]`).
- [X] **`<RuriProgress>`**: Segmented neon bar charts representing loading/charge.
- [X] **`<RuriAlert>`**: Alert warnings displaying hazard overlay patterns (`///`).

### **HUD Context (Overlays)**
- [X] **`<RuriDialog>`**: System overlay panels for prompts and confirmations.
- [X] **`<RuriTooltip>`**: Coordinate detail descriptions on hover.

### **Telemetry Visuals**
- [X] **`<RuriChart>`**: SVG line and bar vector charts for graphing data metrics.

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

**Objective:** Implement the **base panel, text, and button** with dual-mode (light/dark) support.

#### **Tasks:**

- [ ] **`<RuriPanel>` Component**
  - [ ] Create a **clipped panel** with `clip-path` and `drop-shadow` effects.
  - [ ] Add dual-mode support:
    - **Dark mode:** Glowing `drop-shadow` (light colors).
    - **Light mode:** Subtle `drop-shadow` (dark colors).
  - [ ] Test responsiveness and visual consistency.

- [ ] **`<RuriText>` Component**
  - [ ] Style headings and paragraphs with **OKLCH-based colors**.
  - [ ] Add `ruri-glow-text` (dark) and `ruri-shadow-text` (light) classes.
  - [ ] Ensure readability in both modes.

- [ ] **`<RuriButton>` Component**
  - [ ] Implement the **scanning glow effect** (dark) and **shadow effect** (light).
  - [ ] Use `transform: translateX()` for hardware-accelerated animations.
  - [ ] Add HTMX support (e.g., `hx-post`, `hx-target`).
  - [ ] Include opt-in **cybernetic jitter** effect.

- [ ] **Dual-Mode Testing**
  - [ ] Manually test panel, text, and button in **both light and dark modes**.
  - [ ] Verify `drop-shadow` and `clip-path` work as expected.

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

- [ ] **Theme Toggle Button**
  - [ ] Add a button with **🌙/☀️ icons** to switch themes.
  - [ ] Use `localStorage` to persist user preference.
  - [ ] Respect `prefers-color-scheme` for initial theme.

- [ ] **CSS Variables for Themes**
  - [ ] Define `--ruri-light-bg`, `--ruri-light-primary-rgb`, etc.
  - [ ] Override `:root` variables in `[data-theme="light"]`.

- [ ] **JavaScript Logic**
  - [ ] Add `toggleTheme()` function to switch between `light` and `dark`.
  - [ ] Apply theme on page load (check `localStorage` and system preference).

- [ ] **Test Theme Switching**
  - [ ] Verify all components adapt to theme changes.
  - [ ] Test persistence across page reloads.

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

- [ ] **`<RuriNav>` Component**
  - [ ] Implement a **sticky navigation HUD** with `backdrop-filter`.
  - [ ] Add **mobile drawer** with HTMX class-swapping.
  - [ ] Test responsiveness and View Transitions.

- [ ] **`<RuriHero>` Component**
  - [ ] Create a **full-height hero section** with parallax grids.
  - [ ] Add **glowing/shadowed text** for the "Mission Briefing" heading.
  - [ ] Ensure background grids animate smoothly.

- [ ] **`<RuriBento>` Component**
  - [ ] Build an **asymmetrical grid** with notched tiles.
  - [ ] Implement **mouse-tracking gradients** (throttled with `requestAnimationFrame`).
  - [ ] Test performance on low-end devices.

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

- [ ] **`<RuriMetrics>` Component**
  - [ ] Implement **real-time numerical readouts** with HTMX SSE.
  - [ ] Add `<ruri-ticker>` Web Component for smooth number transitions.

- [ ] **`<RuriTabs>` Component**
  - [ ] Build **server-side state tabs** with Hono + HTMX.
  - [ ] Add **roving tabindex** for keyboard navigation.

- [ ] **`<RuriFAQ>` Component**
  - [ ] Use native `<details>` and `<summary>` for zero-JS accordions.
  - [ ] Add **cybernetic chevron** rotation on expand.

- [ ] **`<RuriCTA>` Component**
  - [ ] Create a **high-energy CTA** with pulsing SVG border.
  - [ ] Add **scanning laser line** effect.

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
- HTMX SSE and keyboard navigation fully functional.

---

### **♿ Phase 5: Accessibility &amp; UX**

**Objective:** Audit and refine **accessibility, keyboard navigation, and print mode**.

#### **Tasks:**

- [ ] **Contrast Audit**
  - [ ] Validate all components with [APCA Contrast Calculator](https://www.myndex.com/APCA/).
  - [ ] Adjust colors for **WCAG 3.0 compliance**.

- [ ] **Keyboard Navigation**
  - [ ] Test all interactive elements with `Tab`, `Shift+Tab`, and arrow keys.
  - [ ] Ensure **focus styles** are visible and distinct.

- [ ] **Screen Reader Testing**
  - [ ] Verify announcements in **NVDA** (Windows) and **VoiceOver** (macOS).
  - [ ] Add `aria-live` regions for dynamic updates (e.g., `<RuriMetrics>`).

- [ ] **Print Mode**
  - [ ] Test `@media print` styles for all components.
  - [ ] Ensure **inverted colors** and **solid borders** render correctly.

- [ ] **Reduced Motion**
  - [ ] Test with `prefers-reduced-motion: reduce`.
  - [ ] Add a **global toggle** for animations (stored in `localStorage`).

#### **Deliverables:**

- APCA-compliant contrast ratios.
- Full keyboard and screen reader support.
- Print-optimized styles.

---

### **⚡ Phase 6: Performance Optimization**

**Objective:** Benchmark and optimize **animations, HTMX, and CSS**.

#### **Tasks:**

- [ ] **Lighthouse Audit**
  - [ ] Run **Lighthouse** to identify performance bottlenecks.
  - [ ] Aim for **90+ scores** in Performance, Accessibility, and Best Practices.

- [ ] **Animation Optimization**
  - [ ] Replace `left`/`top` animations with `transform: translate()`.
  - [ ] Throttle `mousemove` events with `requestAnimationFrame`.

- [ ] **HTMX Optimization**
  - [ ] Debounce rapid HTMX swaps (e.g., `hx-trigger="every 500ms"`).
  - [ ] Use **scoped View Transitions** to avoid global collisions.

- [ ] **CSS Optimization**
  - [ ] Minimize complex `clip-path` polygons.
  - [ ] Inline critical SVGs and lazy-load non-critical assets.

- [ ] **Bundle Analysis**
  - [ ] Use **`@unocss/cli`** to purge unused styles.
  - [ ] Check bundle size with **`rollup-plugin-visualizer`**.

#### **Deliverables:**

- Lighthouse scores ≥ 90.
- Optimized animations and HTMX swaps.
- Minimal bundle size.

---

### **📚 Phase 7: Documentation &amp; Testing**

**Objective:** Finalize **documentation, examples, and cross-browser testing**.

#### **Tasks:**

- [ ] **Documentation**
  - [ ] Write **getting started** guide with setup instructions.
  - [ ] Add **component usage examples** (e.g., `<RuriButton>` with HTMX).
  - [ ] Include **troubleshooting** and **FAQ** sections.

- [ ] **Cross-Browser Testing**
  - [ ] Test in **Chrome, Firefox, Safari, Edge** (latest versions).
  - [ ] Use **BrowserStack** or **LambdaTest** for older browsers.
  - [ ] Verify **CSS `clip-path`**, **OKLCH**, and **View Transitions** support.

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
  - [ ] `<RuriPanel>`, `<RuriText>`, and `<RuriButton>` work in both light/dark modes.
  - [ ] Manual testing confirms visual consistency.
- **Phase 2 (Theme System):**
  - [ ] Theme toggle persists across sessions.
  - [ ] All components adapt to theme changes.
- **Phase 3 (Core Components):**
  - [ ] `<RuriNav>`, `<RuriHero>`, and `<RuriBento>` are fully functional.
  - [ ] Mouse-tracking and parallax effects are smooth.
- **Phase 4 (Advanced Components):**
  - [ ] `<RuriMetrics>`, `<RuriTabs>`, `<RuriFAQ>`, and `<RuriCTA>` work as expected.
  - [ ] HTMX SSE and keyboard navigation are fully functional.
- **Phase 5 (Accessibility &amp; UX):**
  - [ ] APCA contrast compliance confirmed.
  - [ ] Keyboard and screen reader support verified.
- **Phase 6 (Performance Optimization):**
  - [ ] Lighthouse scores ≥ 90.
  - [ ] Animations and HTMX swaps are optimized.
- **Phase 7 (Documentation &amp; Testing):**
  - [ ] Documentation is complete and accurate.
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
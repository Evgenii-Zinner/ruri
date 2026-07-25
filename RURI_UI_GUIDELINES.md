# Ruri UI — Developer & LLM Integration Guidelines

This document serves as the authoritative specification and usage guide for **Ruri UI**, a zero-runtime, server-rendered component library built for Hono JSX.

---

## 1. Core Architecture & Philosophy

1. **Zero-Runtime JSX Layouts**: All component layout structure is compiled down to clean HTML5 and standard CSS custom properties. No client-side JavaScript hydration footprint.
2. **OKLCH Color Space**: All design tokens use native OKLCH (`oklch(L C H / alpha)`) for uniform perceptual contrast across OLED Dark and High-Contrast Light themes.
3. **Strict Structural Rule**: **NEVER write raw wrapper `<div>`s with arbitrary flexbox/grid classes** (e.g. `<div class="flex flex-col gap-4">`). ALWAYS use Ruri UI layout primitives (`Stack`, `Cluster`, `Grid`, `Box`, `Section`).

---

## 2. Layout & Structural Primitives

### `<Stack>`
Vertical flexbox container. Replaces `flex flex-col`.

```tsx
import { Stack } from 'ruri'

<Stack gap={4}>
  <ComponentA />
  <ComponentB />
</Stack>
```
* **Props**:
  * `gap?: number` — Numeric scale mapping to 8px steps (`gap={4}` = `1rem`, `gap={8}` = `2rem`).
  * `as?: string` — HTML element tag (default `'div'`).
  * `class?: string` — Additional utility classes.

---

### `<Cluster>`
Horizontal flexbox container with auto-wrapping. Replaces `flex flex-row flex-wrap items-center`.

```tsx
import { Cluster, Button } from 'ruri'

<Cluster gap={3} justify="between" align="center">
  <Button variant="primary">Accept</Button>
  <Button variant="neutral">Decline</Button>
</Cluster>
```
* **Props**:
  * `gap?: number` — Gap scale step.
  * `justify?: 'start' | 'center' | 'end' | 'between' | 'around'`
  * `align?: 'start' | 'center' | 'end' | 'baseline'`

---

### `<Grid>`
Responsive grid layout wrapper.

```tsx
import { Grid, Panel } from 'ruri'

<Grid cols={{ sm: 1, md: 2, lg: 3 }} gap={6}>
  <Panel title="Node 01" />
  <Panel title="Node 02" />
  <Panel title="Node 03" />
</Grid>
```
* **Props**:
  * `cols?: number | { sm?: number; md?: number; lg?: number; xl?: number }`
  * `gap?: number`

---

### `<Box>`
Spacing, background, and clipping boundary container.

```tsx
import { Box } from 'ruri'

<Box class="p-6 bg-ruriVoid/50 rounded-sm">
  {children}
</Box>
```

---

### `<Section>` & `<SectionHeader>`
Semantic content grouping with optional headers.

```tsx
import { Section, SectionHeader, Text } from 'ruri'

<Section category="Telemetry Diagnostics">
  <SectionHeader title="Processor Load" description="Real-time CPU core telemetry" />
  <Text>Content goes here...</Text>
</Section>
```

---

## 3. Typography & Content Primitives

### `<Text>`
Polymorphic heading and body component.

```tsx
import { Text } from 'ruri'

// Display Heading 1
<Text as="h1" size="3xl" weight="bold" variant="primary">
  Command Interface
</Text>

// Muted Body Text
<Text as="p" size="sm" opacity={75}>
  System diagnostic logs initialized.
</Text>
```
* **Props**:
  * `as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'label'`
  * `size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'`
  * `variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'`
  * `font?: 'sans' | 'mono'`
  * `weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'`
  * `opacity?: number` — Opacity percentage (e.g. `70` for `opacity-70`).

---

### `<Code>` & `<TerminalLog>`

```tsx
import { Code, TerminalLog } from 'ruri'

// Inline Code
<Text>Execute <Code>ruri.sync()</Code> to proceed.</Text>

// Monospace Log Stream
<TerminalLog
  lines={[
    { text: 'SYS.INIT: Vector table initialized', variant: 'success' },
    { text: 'WARN.NET: Latency spiked on edge node', variant: 'warning' }
  ]}
/>
```

---

## 4. Actions & Controls

### `<Button>`
Tactical cybernetic button.

```tsx
import { Button } from 'ruri'

<Button variant="primary" shape="cyber">
  ⚡ ENGAGE PURGE
</Button>

<Button variant="danger" shape="notch" jitter>
  TERMINATE NODE
</Button>
```
* **Props**:
  * `variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'`
  * `shape?: 'cyber' | 'notch' | 'standard'`
  * `jitter?: boolean` — Enables subtle cybernetic border flicker animation.

---

### `<Toolbar>`
Action control strip.

```tsx
import { Toolbar, Button } from 'ruri'

<Toolbar title="COMMAND_MATRIX" badge="ONLINE" badgeVariant="success">
  <Button variant="primary">Execute</Button>
</Toolbar>
```

---

## 5. Feedback & Notifications

### `<Alert>` vs `<Callout>`

* **`<Alert>`**: High-visibility status notifications with diagonal hazard background stripes and a hex icon. Use for critical errors or warnings.
* **`<Callout>`**: Quiet, subtle semantic text accents.

```tsx
import { Alert, Callout } from 'ruri'

// High-visibility hazard alert
<Alert title="CRITICAL OVERHEAT" variant="danger">
  Cooling system offline. Initiate immediate shutdown sequence.
</Alert>

// Subtle inline note
<Callout title="System Note" variant="info">
  Cache auto-purges every 15 minutes.
</Callout>
```

---

## 6. Color Tokens & Theme Configuration

All color tokens map cleanly to OKLCH variables:

| Utility Class | Variable Name | Purpose |
| :--- | :--- | :--- |
| `text-ruriPrimary` | `--ruri-primary` | Main Cyber Cyan accent |
| `bg-ruriSuccess/10` | `--ruri-success` | Emerald success state with 10% opacity |
| `bg-ruriWarning/15` | `--ruri-warning` | Amber hazard state with 15% opacity |
| `bg-ruriDanger/20` | `--ruri-danger` | Rose critical danger state |
| `bg-ruriVoid` | `--ruri-bg-void` | Deep OLED black background |
| `bg-ruriSurface` | `--ruri-bg-surface` | Glassmorphic surface container |

---

## 7. Complete Reference Page Template

Use this boilerplate when generating new pages or features:

```tsx
import { Layout } from '../Layout'
import { Stack, Grid, Section, SectionHeader, Panel, Text, Button, Alert, Toolbar } from 'ruri'

export function RenderTelemetryPage() {
  return (
    <Layout pageTitle="Telemetry System">
      <Stack gap={12}>
        <Section title="System Overview">
          <Grid cols={{ sm: 1, md: 2 }} gap={6}>
            <Panel title="Primary Core">
              <Stack gap={4}>
                <Text size="sm" opacity={80}>Core frequency operating within optimal parameters.</Text>
                <Button variant="primary" shape="cyber">Recalibrate</Button>
              </Stack>
            </Panel>

            <Panel title="Security Status">
              <Stack gap={4}>
                <Alert title="Firewall Notice" variant="info">
                  Encrypted channel 04 active.
                </Alert>
              </Stack>
            </Panel>
          </Grid>
        </Section>

        <Toolbar title="OPERATIONAL_CONTROLS" badge="READY" badgeVariant="success">
          <Button variant="success">Deploy Update</Button>
        </Toolbar>
      </Stack>
    </Layout>
  )
}
```

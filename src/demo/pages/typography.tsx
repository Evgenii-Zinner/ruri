import { Layout } from "../Layout";
import { Text, Hero, Panel, List, ListItem } from "../../index";

export function renderTypographyPage(
  isNavOpen: boolean,
  currentPath: string = "",
) {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      pageTitle="Typography - Ruri UI"
    >
      <div class="space-y-12">
        <Hero
          title="Typography Subsystem"
          description="A precision-engineered typographic hierarchy designed for high-density cybernetic interfaces, tactical telemetry displays, and server-first web applications."
        />

        <div class="grid grid-cols-1 gap-12">
          {/* Headings Section */}
          <Panel title="Heading Scale & Hierarchy">
            <div class="space-y-6">
              <div class="border-b border-white/10 pb-4">
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Heading 1 - Display (3XL / 4XL)
                </Text>
                <Text
                  as="h1"
                  class="text-3xl md:text-4xl font-bold tracking-tight ruri-glow-text"
                >
                  Tactical Command Matrix
                </Text>
              </div>

              <div class="border-b border-white/10 pb-4">
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Heading 2 - Section Title (2XL / 3XL)
                </Text>
                <Text
                  as="h2"
                  class="text-2xl md:text-3xl font-semibold tracking-tight"
                >
                  Telemetry Diagnostics & Sensor Array
                </Text>
              </div>

              <div class="border-b border-white/10 pb-4">
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Heading 3 - Sub-Section (XL / 2XL)
                </Text>
                <Text
                  as="h3"
                  class="text-xl md:text-2xl font-medium tracking-tight"
                >
                  Sub-System Quantum Encryption Key
                </Text>
              </div>

              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Heading 4 - Component Header (LG / XL)
                </Text>
                <Text
                  as="h4"
                  class="text-lg md:text-xl font-medium tracking-tight"
                >
                  Node Status: Active Channel 09
                </Text>
              </div>
            </div>
          </Panel>

          {/* Body Text Section */}
          <Panel title="Body & Paragraph Variants">
            <div class="space-y-6">
              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Lead Paragraph
                </Text>
                <Text class="text-base md:text-lg leading-relaxed font-light">
                  Ruri UI provides zero-runtime layout primitives powered by
                  Hono JSX, HTML5 semantics, and CSS custom properties for
                  instant server rendering.
                </Text>
              </div>

              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Standard Body Text
                </Text>
                <Text class="text-sm md:text-base leading-relaxed opacity-90">
                  Every element is crafted to ensure optimal contrast, low
                  latency UI rendering, and crisp readability on both light and
                  high-contrast OLED dark themes.
                </Text>
              </div>

              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Secondary & Small Body Text
                </Text>
                <Text class="text-xs md:text-sm opacity-65 leading-normal">
                  Auxiliary system parameters and configuration parameters
                  mapped to low-frequency background threads.
                </Text>
              </div>
            </div>
          </Panel>

          {/* Lists Section */}
          <Panel title="List Subsystem & Items">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-3"
                >
                  // Unordered Cyber List
                </Text>
                <List>
                  <ListItem>Initialize core quantum telemetry vectors</ListItem>
                  <ListItem>Verify firewall packet security protocols</ListItem>
                  <ListItem>Synchronize edge nodes with main cluster</ListItem>
                </List>
              </div>

              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-3"
                >
                  // Ordered Sequence List
                </Text>
                <List ordered>
                  <ListItem>Execute memory allocation phase 1</ListItem>
                  <ListItem>Mount distributed storage volumes</ListItem>
                  <ListItem>Enable low-latency event bus</ListItem>
                </List>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-white/10">
              <Text
                as="span"
                class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-4"
              >
                // Nested Multi-Tier Telemetry Hierarchy
              </Text>
              <List ordered>
                <ListItem>
                  Primary Diagnostic Procedure
                  <List class="mt-2">
                    <ListItem>Run self-check on optical sensor matrix</ListItem>
                    <ListItem>Calibrate quantum frequency aligners</ListItem>
                  </List>
                </ListItem>
                <ListItem>
                  Secondary Sub-System Deployment
                  <List ordered class="mt-2">
                    <ListItem>Pre-warm reactor auxiliary containment</ListItem>
                    <ListItem>Flush thermal dampener channels</ListItem>
                  </List>
                </ListItem>
              </List>
            </div>
          </Panel>

          {/* Monospace & Code Section */}
          <Panel title="Monospace & Code Representation">
            <div class="space-y-6">
              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Terminal Log Stream
                </Text>
                <div class="p-4 bg-black/40 border border-white/10 rounded font-mono text-xs space-y-1">
                  <p class="text-emerald-400">
                    [04:12:01] SYS.INIT: Memory vector table mapped
                    successfully.
                  </p>
                  <p class="text-ruriPrimary">
                    [04:12:02] NET.SYNC: Handshake verified with node-us-east-1.
                  </p>
                  <p class="text-amber-400">
                    [04:12:05] WARN.CACHE: Buffer usage reached 78.4% capacity.
                  </p>
                </div>
              </div>

              <div>
                <Text
                  as="span"
                  class="text-xs font-mono text-ruriPrimary/60 uppercase tracking-widest block mb-2"
                >
                  // Inline Code Block
                </Text>
                <Text class="text-sm">
                  To execute state synchronization, call{" "}
                  <code class="bg-ruriPrimary/15 text-ruriPrimary px-2 py-0.5 rounded font-mono text-xs border border-ruriPrimary/30">
                    sys.syncState()
                  </code>{" "}
                  before flushing the cache.
                </Text>
              </div>
            </div>
          </Panel>

          {/* Color & Accent Variants */}
          <Panel title="Semantic Text Color Accents">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 border border-ruriPrimary/30 bg-ruriPrimary/5 rounded">
                <Text class="text-xs font-mono uppercase text-ruriPrimary mb-1">
                  Primary Cyber Glow
                </Text>
                <Text class="text-sm font-sans text-ruriPrimary/80">
                  Active connection established.
                </Text>
              </div>

              <div class="p-4 border border-emerald-500/30 bg-emerald-500/5 rounded">
                <Text class="text-xs font-mono uppercase text-emerald-400 mb-1">
                  Success Accent
                </Text>
                <Text class="text-sm font-sans text-emerald-400">
                  All integrity checks passed (100%).
                </Text>
              </div>

              <div class="p-4 border border-amber-500/30 bg-amber-500/5 rounded">
                <Text class="text-xs font-mono uppercase text-amber-400 mb-1">
                  Warning Accent
                </Text>
                <Text class="text-sm font-sans text-amber-400">
                  Bandwidth throttling detected on node 4.
                </Text>
              </div>

              <div class="p-4 border border-rose-500/30 bg-rose-500/5 rounded">
                <Text class="text-xs font-mono uppercase text-rose-400 mb-1">
                  Danger Accent
                </Text>
                <Text class="text-sm font-sans text-rose-400">
                  Critical voltage deviation detected!
                </Text>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </Layout>
  );
}

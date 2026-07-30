import { Layout } from '../Layout'
import {
  Text,
  Hero,
  List,
  ListItem,
  Stack,
  Grid,
  SectionHeader,
  Code,
  TerminalLog,
  Callout,
  Section
} from '../../index'

export function renderTypographyPage(isNavOpen: boolean, currentPath: string = '') {
  return (
    <Layout isNavOpen={isNavOpen} currentPath={currentPath} pageTitle="Typography - Ruri UI">
      <Stack gap={12}>
        <Hero
          title="Typography Subsystem"
          description="A precision-engineered typographic hierarchy designed for high-density cybernetic interfaces, tactical telemetry displays, and server-first web applications."
        />

        <Stack gap={12}>
          {/* Headings Section */}
          <Section title="Heading Scale & Hierarchy">
            <Stack gap={6}>
              <div class="border-b border-white/10 pb-4">
                <SectionHeader title="Heading 1 - Display (3XL / 4XL)" />
                <Text as="h1" class="text-3xl md:text-4xl font-bold tracking-tight ruri-glow-text">
                  Tactical Command Matrix
                </Text>
              </div>

              <div class="border-b border-white/10 pb-4">
                <SectionHeader title="Heading 2 - Section Title (2XL / 3XL)" />
                <Text as="h2" class="text-2xl md:text-3xl font-semibold tracking-tight">
                  Telemetry Diagnostics & Sensor Array
                </Text>
              </div>

              <div class="border-b border-white/10 pb-4">
                <SectionHeader title="Heading 3 - Sub-Section (XL / 2XL)" />
                <Text as="h3" class="text-xl md:text-2xl font-medium tracking-tight">
                  Sub-System Quantum Encryption Key
                </Text>
              </div>

              <div>
                <SectionHeader title="Heading 4 - Component Header (LG / XL)" />
                <Text as="h4" class="text-lg md:text-xl font-medium tracking-tight">
                  Node Status: Active Channel 09
                </Text>
              </div>
            </Stack>
          </Section>

          {/* Body Text Section */}
          <Section title="Body & Paragraph Variants">
            <Stack gap={6}>
              <div>
                <SectionHeader title="Lead Paragraph" />
                <Text class="text-base md:text-lg leading-relaxed font-light">
                  Ruri UI provides zero-runtime layout primitives powered by Hono JSX, HTML5
                  semantics, and CSS custom properties for instant server rendering.
                </Text>
              </div>

              <div>
                <SectionHeader title="Standard Body Text" />
                <Text class="text-sm md:text-base leading-relaxed opacity-90">
                  Every element is crafted to ensure optimal contrast, low latency UI rendering, and
                  crisp readability on both light and high-contrast OLED dark themes.
                </Text>
              </div>

              <div>
                <SectionHeader title="Secondary & Small Body Text" />
                <Text class="text-xs md:text-sm opacity-65 leading-normal">
                  Auxiliary system parameters and configuration parameters mapped to low-frequency
                  background threads.
                </Text>
              </div>
            </Stack>
          </Section>

          {/* Lists Section */}
          <Section title="List Subsystem & Items">
            <Grid cols={{ sm: 1, md: 2 }} gap={8}>
              <div>
                <SectionHeader title="Unordered Cyber List" />
                <List>
                  <ListItem>Initialize core quantum telemetry vectors</ListItem>
                  <ListItem>Verify firewall packet security protocols</ListItem>
                  <ListItem>Synchronize edge nodes with main cluster</ListItem>
                </List>
              </div>

              <div>
                <SectionHeader title="Ordered Sequence List" />
                <List ordered>
                  <ListItem>Execute memory allocation phase 1</ListItem>
                  <ListItem>Mount distributed storage volumes</ListItem>
                  <ListItem>Enable low-latency event bus</ListItem>
                </List>
              </div>
            </Grid>

            <div class="mt-8 pt-6 border-t border-white/10">
              <SectionHeader title="Nested Multi-Tier Telemetry Hierarchy" />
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
          </Section>

          {/* Monospace & Code Section */}
          <Section title="Monospace & Code Representation">
            <Stack gap={6}>
              <div>
                <SectionHeader title="Terminal Log Stream" />
                <TerminalLog
                  lines={[
                    {
                      text: 'SYS.INIT: Memory vector table mapped successfully.',
                      variant: 'success'
                    },
                    {
                      text: 'NET.SYNC: Handshake verified with node-us-east-1.',
                      variant: 'primary'
                    },
                    { text: 'WARN.CACHE: Buffer usage reached 78.4% capacity.', variant: 'warning' }
                  ]}
                />
              </div>

              <div>
                <SectionHeader title="Inline Code Block" />
                <Text class="text-sm">
                  To execute state synchronization, call <Code>sys.syncState()</Code> before
                  flushing the cache.
                </Text>
              </div>
            </Stack>
          </Section>

          {/* Color & Accent Variants */}
          <Section title="Semantic Text Color Accents">
            <Grid cols={{ sm: 1, md: 2 }} gap={4}>
              <Callout variant="primary" title="Primary Cyber Glow">
                Active connection established.
              </Callout>

              <Callout variant="success" title="Success Accent">
                All integrity checks passed (100%).
              </Callout>

              <Callout variant="warning" title="Warning Accent">
                Bandwidth throttling detected on node 4.
              </Callout>

              <Callout variant="danger" title="Danger Accent">
                Critical voltage deviation detected!
              </Callout>
            </Grid>
          </Section>
        </Stack>
      </Stack>
    </Layout>
  )
}

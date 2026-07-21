import { Layout } from '../Layout'
import { Text } from '../../index'

export function renderTypographyPage(isNavOpen: boolean) {
  return (
    <Layout isNavOpen={isNavOpen} title="Typography Subsystem" description="Exploring textual variants and typographic hierarchies." pageTitle="Typography - Ruri UI">
      <section>
        <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
          Typography System
        </Text>

        <div class="space-y-8">
          <div>
            <Text as="h3" class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">// Headings</Text>
            <div class="space-y-4">
              <Text as="h1" class="text-4xl font-bold tracking-tight">System Node Alpha</Text>
              <Text as="h2" class="text-3xl font-semibold tracking-tight">Diagnostics Array</Text>
              <Text as="h3" class="text-2xl font-medium tracking-tight">Uplink Status</Text>
              <Text as="h4" class="text-xl font-medium tracking-tight">Memory Bank 01</Text>
            </div>
          </div>

          <div>
            <Text as="h3" class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">// Body Text</Text>
            <div class="space-y-4">
              <Text>
                Standard body text. The quick brown fox jumps over the lazy dog.
                System telemetry is reporting nominal values across all local clusters.
              </Text>
              <Text class="text-sm opacity-80">
                Small text variant. Used for secondary descriptions and auxiliary data points.
              </Text>
              <Text class="text-xs opacity-60">
                Extra small text. Often used for fine print or dense data tables.
              </Text>
            </div>
          </div>

          <div>
            <Text as="h3" class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">// Monospace / Code</Text>
            <div class="space-y-4">
              <Text class="font-mono text-sm">
                [SYS.LOG] Initialization sequence started at 04:00:00 UTC.
              </Text>
              <Text class="font-mono text-sm text-ruriPrimary">
                vector.align( [ 0.94, -0.12, 1.05 ] ) // PRIMARY LOCK
              </Text>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

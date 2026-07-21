import { Layout } from '../Layout'
import { Panel, Text, Tabs, FAQ } from '../../index'

export function renderPanelsPage(isNavOpen: boolean) {
  const demoTabs = [
    {
      id: 'specs',
      label: 'System Specs',
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>PROCESSOR: RURI_CORE_V8 (ACTIVE)</div>
          <div>THREAD LOCKS: NOMINAL (64/64)</div>
          <div>BUS LOAD: 0.04%</div>
        </div>
      )
    },
    {
      id: 'threats',
      label: 'Threat Log',
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>FW_WALL: ACTIVE (SECURE)</div>
          <div>INTRUSIONS: 0 DETECTED</div>
          <div class="text-emerald-500">// ALL PROTOCOLS SAFE</div>
        </div>
      )
    },
    {
      id: 'uplink',
      label: 'Uplink Sync',
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>BANDWIDTH: 10 Gbps (SAT)</div>
          <div>LATENCY: 14.8 ms (STABLE)</div>
          <div>UPLINK: SYNCHRONIZED</div>
        </div>
      )
    }
  ]

  const demoFAQ = [
    {
      question: "How is diagnostic telemetry compiled?",
      answer: "Diagnostic telemetry vectors are compiled directly by server-side Hono handlers and rendered in low-overhead markup. Segmented bars animate purely using browser CSS transitions."
    },
    {
      question: "Is there any client-side runtime overhead?",
      answer: "No. All core elements are styled natively in CSS and render without heavy bundle loads. Interactive toggles leverage native HTML states like details/summary and event delegation."
    }
  ]

  return (
    <Layout isNavOpen={isNavOpen} title="Panel Containers" description="Structured modules and data layout wrappers." pageTitle="Panels - Ruri UI">
      <section>
        <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
          Panel Variations
        </Text>

        <div class="space-y-8">
          {/* Standard Panels */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel title="Standard Panel">
              <Text class="text-sm opacity-80">This is a standard informational panel with a title.</Text>
            </Panel>

            <Panel>
              <Text class="text-sm opacity-80">This panel has no title but maintains structural corners and background.</Text>
            </Panel>
          </div>

          {/* Nested Panels */}
          <Panel title="Nested Panel Architecture">
            <div class="space-y-4">
              <Text class="text-sm opacity-80 mb-4">Panels can be nested securely to create complex hierarchies.</Text>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Panel title="Sub-node Alpha" class="bg-black/20">
                  <Text class="text-xs opacity-70">Internal structure 01.</Text>
                </Panel>
                <Panel title="Sub-node Beta" class="bg-black/20">
                  <Text class="text-xs opacity-70">Internal structure 02.</Text>
                </Panel>
              </div>
            </div>
          </Panel>

          {/* Panels with Lists/Interactive Elements */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel title="Core Hardware Schedulers">
              <Tabs tabs={demoTabs} />
            </Panel>

            <Panel title="System FAQ">
              <div class="space-y-4">
                <Text as="h3" class="text-xs font-mono opacity-50 uppercase tracking-wider mb-2">
                  // Core Documentation FAQ
                </Text>
                <FAQ items={demoFAQ} />
              </div>
            </Panel>
          </div>
        </div>
      </section>
    </Layout>
  )
}

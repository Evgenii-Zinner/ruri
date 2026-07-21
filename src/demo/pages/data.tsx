import { Layout } from '../Layout'
import { Text, Table, Separator, Panel } from '../../index'

export function renderDataPage(isNavOpen: boolean) {
  const tableHeaders = ["Node ID", "Status", "Uptime", "Load"]
  const tableRows = [
    ["N-001", "Online", "45d 12h", "14%"],
    ["N-002", "Online", "45d 12h", "22%"],
    ["N-003", "Standby", "2d 4h", "2%"],
    ["N-004", "Offline", "0d 0h", "0%"],
    ["N-005", "Online", "12d 8h", "88%"]
  ]

  return (
    <Layout isNavOpen={isNavOpen} title="Data Display" description="Tables, lists, and layout separators." pageTitle="Data - Ruri UI">
      <div class="space-y-16">
        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Data Tables
          </Text>
          <Panel title="System Nodes List" contentClass="p-0">
            <Table headers={tableHeaders} rows={tableRows} />
          </Panel>
        </section>

        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Separators
          </Text>
          <Panel title="Content Divisions">
            <div class="space-y-4">
              <Text>Section Alpha: Primary configurations and user settings.</Text>

              <Separator />

              <Text>Section Beta: Advanced hardware toggles and telemetry streams.</Text>

              <Separator class="opacity-30 border-dashed" />

              <Text>Section Gamma: Experimental features. Use with caution.</Text>

              <div class="flex items-center gap-4 h-12 mt-8">
                <Text class="text-sm">Inline Item A</Text>
                <Separator orientation="vertical" />
                <Text class="text-sm">Inline Item B</Text>
                <Separator orientation="vertical" />
                <Text class="text-sm">Inline Item C</Text>
              </div>
            </div>
          </Panel>
        </section>
      </div>
    </Layout>
  )
}

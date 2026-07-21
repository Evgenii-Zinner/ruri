import { Layout } from '../Layout'
import { Text, Dialog, Tooltip, Panel, Button } from '../../index'

export function renderOverlaysPage(isNavOpen: boolean) {
  return (
    <Layout isNavOpen={isNavOpen} title="Overlays & Modals" description="Floating UI elements and interactive dialogs." pageTitle="Overlays - Ruri UI">
      <div class="space-y-16">
        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Tooltips
          </Text>
          <Panel title="Hover Information">
            <div class="flex flex-wrap gap-8 items-center h-32">
              <Tooltip content="System telemetry stream link">
                <Button class="bg-transparent border border-ruriPrimary/30">Hover Me (Top)</Button>
              </Tooltip>

              <Tooltip content="Engage primary thrusters" position="bottom">
                <Button class="bg-transparent border border-ruriPrimary/30">Hover Me (Bottom)</Button>
              </Tooltip>

              <Tooltip content="Warning: Destructive action" position="right">
                <Button class="bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30">Hover Me (Right)</Button>
              </Tooltip>
            </div>
          </Panel>
        </section>

        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Dialogs / Modals
          </Text>
          <Panel title="Modal Triggers">
            <div class="flex flex-wrap gap-6">
              <Dialog id="dlg-info" title="Node Alpha Status">
                <div class="space-y-4">
                  <Text>Primary node is currently operating at nominal parameters.</Text>
                  <Text class="font-mono text-xs opacity-70">Uptime: 45 days, 12 hours.</Text>
                  <div class="flex justify-end gap-4 mt-6">
                    <label for="dlg-info" class="ruri-button cursor-pointer px-4 py-2 text-xs border border-ruriPrimary/30 hover:bg-ruriPrimary/10">Close</label>
                  </div>
                </div>
              </Dialog>
              <label for="dlg-info" class="ruri-button cursor-pointer px-4 py-2 border border-ruriPrimary/30 bg-ruriPrimary/10 hover:bg-ruriPrimary/20 uppercase font-mono text-xs tracking-widest">
                Open Info Dialog
              </label>

              <Dialog id="dlg-warn" title="CRITICAL ALERT">
                <div class="space-y-4">
                  <Text class="text-red-400">Warning: Proceeding will purge all active memory caches. This action cannot be reversed.</Text>
                  <div class="flex justify-end gap-4 mt-6">
                    <label for="dlg-warn" class="ruri-button cursor-pointer px-4 py-2 text-xs border border-white/20 hover:bg-white/5">Cancel</label>
                    <label for="dlg-warn" class="ruri-button cursor-pointer px-4 py-2 text-xs bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/40">Confirm Purge</label>
                  </div>
                </div>
              </Dialog>
              <label for="dlg-warn" class="ruri-button cursor-pointer px-4 py-2 border border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500/20 uppercase font-mono text-xs tracking-widest">
                Open Warning Dialog
              </label>
            </div>
          </Panel>
        </section>
      </div>
    </Layout>
  )
}

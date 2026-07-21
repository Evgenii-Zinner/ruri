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
                <Button variant="danger">Hover Me (Right)</Button>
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
              {/* Info Dialog */}
              <Dialog id="dlg-info" title="Node Alpha Status" showActions onConfirmText="Acknowledge" onCancelText="Dismiss">
                <div class="space-y-4">
                  <Text>Primary node is currently operating at nominal parameters.</Text>
                  <Text class="font-mono text-xs opacity-70">Uptime: 45 days, 12 hours.</Text>
                </div>
              </Dialog>
              <Button
                data-ruri-dialog-trigger="dlg-info"
                variant="info"
              >
                Open Info Dialog
              </Button>

              {/* Warning Dialog */}
              <Dialog id="dlg-warn" title="CRITICAL ALERT">
                <div class="space-y-4">
                  <Text class="text-rose-400 font-mono text-xs">
                    Warning: Proceeding will purge all active memory caches. This action cannot be reversed.
                  </Text>
                  <div class="flex justify-end gap-3 mt-6 pt-3 border-t border-ruriPrimary/15">
                    <Button
                      data-ruri-dialog-close="cancel"
                      variant="neutral"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="danger"
                      data-ruri-dialog-close="ok"
                    >
                      Confirm Purge
                    </Button>
                  </div>
                </div>
              </Dialog>
              <Button
                data-ruri-dialog-trigger="dlg-warn"
                variant="danger"
              >
                Open Warning Dialog
              </Button>
            </div>
          </Panel>
        </section>
      </div>
    </Layout>
  )
}

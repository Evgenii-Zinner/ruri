import { Layout } from '../Layout'
import { Text, Dialog, Tooltip, Panel, Button } from '../../index'

export function renderOverlaysPage(isNavOpen: boolean, currentPath: string = "") {
  return (
    <Layout isNavOpen={isNavOpen} currentPath={currentPath} title="Overlays & Modals" description="Floating UI elements and interactive dialogs." pageTitle="Overlays - Ruri UI">
      <div class="space-y-16">

        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Icon Buttons
          </Text>
          <Panel title="Single-Symbol HUD Buttons">
            <div class="flex flex-wrap gap-6 items-center">
              <Button shape="icon" aria-label="Close">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 3L3 9M3 3l6 6"/>
                </svg>
              </Button>
              <Button shape="icon" aria-label="Settings">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </Button>
              <Button shape="icon" variant="warning" aria-label="Alert">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </Button>
              <Button shape="icon" variant="danger" aria-label="Delete">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
                </svg>
              </Button>
            </div>
          </Panel>
        </section>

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

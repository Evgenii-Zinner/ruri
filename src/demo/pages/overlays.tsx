import { Layout } from '../Layout'
import {
  Text,
  Dialog,
  Tooltip,
  Panel,
  Button,
  Avatar,
  HexMenu,
  HoneycombImage,
  HoneycombCarousel
} from '../../index'

export function renderOverlaysPage(isNavOpen: boolean, currentPath: string = '') {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Overlays & Media"
      description="Floating UI elements, dialogs, and interactive media subsystems."
      pageTitle="Overlays - Ruri UI"
    >
      <div class="space-y-16">
        {/* ==============================================================
            HEXAGONAL NAVIGATION MENU SHOWCASE (HEXAGRAM STYLE)
            ============================================================== */}
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Hexagonal Navigation Grid (HexMenu)
          </Text>
          <Panel title="Honeycomb Command Array">
            <div class="flex justify-center p-8 bg-ruriVoid/50 rounded-sm">
              <HexMenu
                size="xl"
                gap={4}
                items={[
                  {
                    id: 'services',
                    row: 0,
                    col: 1,
                    label: 'Services',
                    variant: 'danger',
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                    )
                  },
                  {
                    id: 'hero-photo-1',
                    row: 0,
                    col: 2,
                    src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=70&w=150&auto=format&fit=crop'
                  },
                  {
                    id: 'about',
                    row: 0,
                    col: 3,
                    label: 'About Us',
                    variant: 'info',
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    )
                  },
                  {
                    id: 'portfolio',
                    row: 1,
                    col: 1,
                    label: 'Portfolio',
                    variant: 'success',
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                    )
                  },
                  {
                    id: 'lab',
                    row: 1,
                    col: 2,
                    label: 'Laboratory',
                    variant: 'warning',
                    active: true,
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
                        <line x1="8.5" y1="2" x2="15.5" y2="2" />
                      </svg>
                    )
                  },
                  {
                    id: 'news',
                    row: 1,
                    col: 3,
                    label: 'News',
                    variant: 'danger',
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    )
                  },
                  {
                    id: 'hero-photo-2',
                    row: 2,
                    col: 2,
                    src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=70&w=150&auto=format&fit=crop'
                  },
                  {
                    id: 'contact',
                    row: 2,
                    col: 3,
                    label: 'Contact',
                    variant: 'info',
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    )
                  }
                ]}
              />
            </div>
          </Panel>
        </section>

        {/* ==============================================================
            AVATAR SHOWCASE
            ============================================================== */}
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Avatars (Nodes & Operatives)
          </Text>
          <Panel title="Avatar Statuses & Color Themes" class="mb-8">
            <div class="space-y-10">
              {/* Status Indicators */}
              <div>
                <Text
                  as="h3"
                  class="text-[10px] uppercase font-mono tracking-widest opacity-60 mb-4"
                >
                  Operative Statuses
                </Text>
                <div class="flex flex-wrap gap-8 items-end">
                  <div class="flex flex-col items-center gap-3">
                    <Avatar
                      size="lg"
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=70&w=120&auto=format&fit=crop"
                      status="online"
                    />
                    <Text class="text-[10px] font-mono opacity-50">Online</Text>
                  </div>
                  <div class="flex flex-col items-center gap-3">
                    <Avatar
                      size="lg"
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=70&w=120&auto=format&fit=crop"
                      status="away"
                    />
                    <Text class="text-[10px] font-mono opacity-50">Away</Text>
                  </div>
                  <div class="flex flex-col items-center gap-3">
                    <Avatar
                      size="lg"
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=70&w=120&auto=format&fit=crop"
                      status="busy"
                    />
                    <Text class="text-[10px] font-mono opacity-50">Busy</Text>
                  </div>
                  <div class="flex flex-col items-center gap-3">
                    <Avatar
                      size="lg"
                      src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=70&w=120&auto=format&fit=crop"
                      status="offline"
                    />
                    <Text class="text-[10px] font-mono opacity-50">Offline</Text>
                  </div>
                  <div class="flex flex-col items-center gap-3">
                    <Avatar size="lg" fallback="SYS" status="online" glow variant="info" />
                    <Text class="text-[10px] font-mono opacity-50">Fallback & Glow</Text>
                  </div>
                </div>
              </div>

              {/* Color Themes & Glow */}
              <div>
                <Text
                  as="h3"
                  class="text-[10px] uppercase font-mono tracking-widest opacity-60 mb-4"
                >
                  Color Themes & Tactical Glow
                </Text>
                <div class="flex flex-wrap gap-8 items-end">
                  <div class="flex flex-col items-center gap-3">
                    <Avatar size="md" variant="info" fallback="INF" glow />
                    <Text class="text-[10px] font-mono opacity-50">Info</Text>
                  </div>
                  <div class="flex flex-col items-center gap-3">
                    <Avatar size="md" variant="success" fallback="OK" glow />
                    <Text class="text-[10px] font-mono opacity-50">Success</Text>
                  </div>
                  <div class="flex flex-col items-center gap-3">
                    <Avatar size="md" variant="warning" fallback="WRN" glow />
                    <Text class="text-[10px] font-mono opacity-50">Warning</Text>
                  </div>
                  <div class="flex flex-col items-center gap-3">
                    <Avatar size="md" variant="danger" fallback="ERR" glow />
                    <Text class="text-[10px] font-mono opacity-50">Danger</Text>
                  </div>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <Text
                  as="h3"
                  class="text-[10px] uppercase font-mono tracking-widest opacity-60 mb-4"
                >
                  Scales
                </Text>
                <div class="flex flex-wrap gap-8 items-end">
                  <div class="flex flex-col items-center gap-2">
                    <Avatar
                      size="sm"
                      status="online"
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=70&w=120&auto=format&fit=crop"
                    />
                    <Text class="text-[10px] font-mono opacity-50">SM (32px)</Text>
                  </div>
                  <div class="flex flex-col items-center gap-2">
                    <Avatar
                      size="md"
                      status="away"
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=70&w=120&auto=format&fit=crop"
                    />
                    <Text class="text-[10px] font-mono opacity-50">MD (48px)</Text>
                  </div>
                  <div class="flex flex-col items-center gap-2">
                    <Avatar
                      size="lg"
                      status="busy"
                      glow
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=70&w=120&auto=format&fit=crop"
                    />
                    <Text class="text-[10px] font-mono opacity-50">LG (64px)</Text>
                  </div>
                  <div class="flex flex-col items-center gap-2">
                    <Avatar
                      size="xl"
                      status="offline"
                      src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=70&w=120&auto=format&fit=crop"
                    />
                    <Text class="text-[10px] font-mono opacity-50">XL (96px)</Text>
                  </div>
                  <div class="flex flex-col items-center gap-2">
                    <Avatar
                      size="2xl"
                      status="online"
                      glow
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=70&w=120&auto=format&fit=crop"
                    />
                    <Text class="text-[10px] font-mono opacity-50">2XL (128px)</Text>
                  </div>
                </div>
              </div>
            </div>
          </Panel>
        </section>

        {/* ==============================================================
            HONEYCOMB IMAGE SHOWCASE
            ============================================================== */}
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Tactical Media Containers
          </Text>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <HoneycombImage
              src="https://images.unsplash.com/photo-1614729939124-03290b56c9ce?q=70&w=400&auto=format&fit=crop"
              headerText="Sector 7G Overview"
              variant="info"
            />
            <HoneycombImage
              src="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=70&w=400&auto=format&fit=crop"
              headerText="Security Alert: Breach Detected"
              variant="danger"
            />
          </div>
        </section>

        {/* ==============================================================
            HONEYCOMB CAROUSEL SHOWCASE
            ============================================================== */}
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Interactive Telemetry Carousels
          </Text>
          <Panel title="Honeycomb Preview Carousel">
            <HoneycombCarousel
              items={[
                {
                  id: 'alpha',
                  src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=70&w=400&auto=format&fit=crop',
                  alt: 'Earth Orbit'
                },
                {
                  id: 'beta',
                  src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=70&w=400&auto=format&fit=crop',
                  alt: 'Nebula'
                },
                {
                  id: 'gamma',
                  src: 'https://images.unsplash.com/photo-1614729939124-03290b56c9ce?q=70&w=400&auto=format&fit=crop',
                  alt: 'Deep Space'
                },
                {
                  id: 'delta',
                  src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=70&w=400&auto=format&fit=crop',
                  alt: 'Satellite'
                },
                {
                  id: 'epsilon',
                  src: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=70&w=400&auto=format&fit=crop',
                  alt: 'Launch'
                }
              ]}
            />
          </Panel>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Icon Buttons
          </Text>
          <Panel title="Single-Symbol HUD Buttons">
            <div class="flex flex-wrap gap-6 items-center">
              <Button shape="icon" aria-label="Close">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M9 3L3 9M3 3l6 6" />
                </svg>
              </Button>
              <Button shape="icon" aria-label="Settings">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </Button>
              <Button shape="icon" variant="warning" aria-label="Alert">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </Button>
              <Button shape="icon" variant="danger" aria-label="Delete">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4h6v2" />
                </svg>
              </Button>
            </div>
          </Panel>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Tooltips
          </Text>
          <Panel title="Hover Information">
            <div class="flex flex-wrap gap-8 items-center h-32">
              <Tooltip content="System telemetry stream link">
                <Button class="bg-transparent border border-ruriPrimary/30">Hover Me (Top)</Button>
              </Tooltip>

              <Tooltip content="Engage primary thrusters" position="bottom">
                <Button class="bg-transparent border border-ruriPrimary/30">
                  Hover Me (Bottom)
                </Button>
              </Tooltip>

              <Tooltip content="Warning: Destructive action" position="right">
                <Button variant="danger">Hover Me (Right)</Button>
              </Tooltip>
            </div>
          </Panel>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Dialogs / Modals
          </Text>
          <Panel title="Modal Triggers">
            <div class="flex flex-wrap gap-6">
              {/* Info Dialog */}
              <Dialog
                id="dlg-info"
                title="Node Alpha Status"
                showActions
                onConfirmText="Acknowledge"
                onCancelText="Dismiss"
              >
                <div class="space-y-4">
                  <Text>Primary node is currently operating at nominal parameters.</Text>
                  <Text class="font-mono text-xs opacity-70">Uptime: 45 days, 12 hours.</Text>
                </div>
              </Dialog>
              <Button data-ruri-dialog-trigger="dlg-info" variant="info">
                Open Info Dialog
              </Button>

              {/* Warning Dialog */}
              <Dialog id="dlg-warn" title="CRITICAL ALERT">
                <div class="space-y-4">
                  <Text class="text-rose-400 font-mono text-xs">
                    Warning: Proceeding will purge all active memory caches. This action cannot be
                    reversed.
                  </Text>
                  <div class="flex justify-end gap-3 mt-6 pt-3 border-t border-ruriPrimary/15">
                    <Button data-ruri-dialog-close="cancel" variant="neutral">
                      Cancel
                    </Button>
                    <Button variant="danger" data-ruri-dialog-close="ok">
                      Confirm Purge
                    </Button>
                  </div>
                </div>
              </Dialog>
              <Button data-ruri-dialog-trigger="dlg-warn" variant="danger">
                Open Warning Dialog
              </Button>
            </div>
          </Panel>
        </section>
      </div>
    </Layout>
  )
}

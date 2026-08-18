import { Layout } from '../Layout'
import { Button, CTA, Frame, Stack, Grid, Cluster, Toolbar, SectionHeader } from '../../index'

export function renderButtonsPage(isNavOpen: boolean, currentPath: string = '') {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Interactive Elements"
      description="Sci-fi HUD buttons, shape variants, and tactical action toolbars."
      pageTitle="Buttons - Ruri UI"
    >
      <Stack gap={12}>
        {/* Section 1: High-Fidelity Cyberpunk HUD Buttons (Featured Shapes) */}
        <Stack gap={6}>
          <SectionHeader title="1. Signature Cyberpunk HUD Shapes (2-Layer Clip-Path Outline & Glowing Shadows)" />

          <Grid cols={{ sm: 1, lg: 3 }} gap={6}>
            {/* Shape 1: Cyber Cut with Top Notch & Accent Dots */}
            <Toolbar title="Cyber Cut (Top Notch & Dots)">
              <Cluster gap={4}>
                <Button shape="cyber" variant="info">
                  BRAND SECURE
                </Button>
                <Button shape="cyber" variant="success">
                  NOMINAL ACTIVE
                </Button>
              </Cluster>
            </Toolbar>

            {/* Shape 2: Tech Stripes & Chamfered Edges */}
            <Toolbar title="Tech Stripes & Chamfers">
              <Cluster gap={4}>
                <Button shape="stripes" variant="warning">
                  INITIALIZE LINK
                </Button>
                <Button shape="stripes" variant="info">
                  CONNECT SAT
                </Button>
              </Cluster>
            </Toolbar>

            {/* Shape 3: Tactical Side-Bar */}
            <Toolbar title="Tactical Side-Bar Accent">
              <Cluster gap={4}>
                <Button shape="side-bar" variant="danger">
                  DATA STREAM_
                </Button>
                <Button shape="side-bar" variant="neutral">
                  CORE.STANDBY
                </Button>
              </Cluster>
            </Toolbar>
          </Grid>
        </Stack>

        {/* Section 2: HUD Button Shape Geometries */}
        <Stack gap={6}>
          <SectionHeader title="2. Tactical Shape Library (Modular HUD Outlines)" />

          <Cluster gap={4}>
            {/* Cyber */}
            <Button shape="cyber" variant="default">
              [CYBER]
            </Button>

            {/* Stripes */}
            <Button shape="stripes" variant="default">
              [STRIPES]
            </Button>

            {/* Side-bar */}
            <Button shape="side-bar" variant="default">
              [SIDE-BAR]
            </Button>

            {/* Default L-Corner */}
            <Button shape="default">[DEFAULT]</Button>

            {/* Stepped Cut */}
            <Button shape="stepped">[STEPPED]</Button>

            {/* Top/Bottom Notch */}
            <Button shape="notch">[NOTCH]</Button>

            {/* Hash Grate */}
            <Button shape="grate">[GRATE]</Button>

            {/* LED Dots */}
            <Button shape="dots">[DOTS]</Button>

            {/* Accent Block Bar */}
            <Button shape="block">[BLOCK]</Button>
          </Cluster>
        </Stack>

        {/* Section 3: Tactical Color Status Variants */}
        <Stack gap={6}>
          <SectionHeader title="3. Tactical Color Status Variants (High-Fidelity Shapes)" />

          <Cluster gap={4}>
            <Button variant="default" shape="cyber">
              CORE.PRIMARY
            </Button>
            <Button variant="success" shape="cyber">
              CORE.NOMINAL
            </Button>
            <Button variant="warning" shape="stripes">
              CORE.CAUTION
            </Button>
            <Button variant="danger" shape="side-bar">
              CORE.BREACH
            </Button>
            <Button variant="info" shape="cyber">
              CORE.SYNC
            </Button>
            <Button variant="neutral" shape="stripes">
              CORE.STANDBY
            </Button>
          </Cluster>
        </Stack>

        {/* Section 4: Interactive Control Matrices & Micro-Animations */}
        <Stack gap={6}>
          <SectionHeader title="4. Interactive Control Matrices & Micro-Animations" />

          <Grid cols={{ sm: 1, md: 2 }} gap={6}>
            {/* Toolbar 1: Command Matrix */}
            <Toolbar title="COMMAND_MATRIX_V1" badge="READY" badgeVariant="success">
              <Cluster gap={3}>
                <Button variant="info" shape="cyber">
                  ⚡ EXECUTE PURGE
                </Button>
                <Button variant="warning" shape="grate">
                  RE-INDEX
                </Button>
                <Button variant="neutral" shape="notch">
                  FLUSH BUFFER
                </Button>
              </Cluster>
            </Toolbar>

            {/* Toolbar 2: Security Controls */}
            <Toolbar title="TACTICAL_OVERRIDE" badge="LOCKED" badgeVariant="danger">
              <Cluster gap={3}>
                <Button variant="danger" shape="cyber" jitter>
                  ⚡ ENGAGE SHIELDS
                </Button>
                <Button variant="success" shape="dots">
                  LOCK VECTOR
                </Button>
              </Cluster>
            </Toolbar>
          </Grid>
        </Stack>

        {/* Section 5: Holographic Frames & CTA */}
        <Stack gap={6}>
          <SectionHeader title="5. Holographic Frames & Call to Action (Cyber & Stripes Formats)" />

          <Grid cols={{ sm: 1, md: 2 }} gap={6}>
            <Frame
              variant="cyber"
              title="Targeting Matrix // active_lock"
              class="h-[140px] text-ruriPrimary"
            >
              <div class="flex flex-col gap-2 font-mono text-[11px] opacity-80 py-1">
                <div>CORE.MODE: RADAR_RUN</div>
                <div>VECTOR.LOCK: 142.18 / 0.942</div>
                <div class="text-ruriSuccess font-semibold">[TARGET ENGAGED]</div>
              </div>
            </Frame>

            <Frame variant="stripes" title="Core Telemetry" class="h-[140px] text-ruriPrimary/85">
              <span class="text-xs font-sans tracking-wide py-2 leading-relaxed">
                Cyberpunk frame layout using the signature tech stripes and chamfered edges. Fully
                fluid and styled for high-density HUD sub-modules.
              </span>
            </Frame>
          </Grid>

          <CTA
            title="Synchronize Command Console"
            description="Establish secure websocket uplink to primary node clusters and execute core diagnostics."
          >
            <Cluster gap={4} justify="center">
              <Button variant="info" shape="cyber">
                ⚡ INITIATE LINK
              </Button>
              <Button variant="neutral" shape="stripes">
                ABSTAIN
              </Button>
            </Cluster>
          </CTA>
        </Stack>
      </Stack>
    </Layout>
  )
}

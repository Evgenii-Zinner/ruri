import { Layout } from "../Layout";
import { Text, Button, CTA, Badge, Frame } from "../../index";

export function renderButtonsPage(
  isNavOpen: boolean,
  currentPath: string = "",
) {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Interactive Elements"
      description="Sci-fi HUD buttons, shape variants, and tactical action toolbars."
      pageTitle="Buttons - Ruri UI"
    >
      <div class="space-y-12">
        {/* Section 1: High-Fidelity Cyberpunk HUD Buttons (Featured Shapes) */}
        <section class="space-y-6">
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-2 uppercase tracking-widest text-ruriPrimary/80"
          >
            1. Signature Cyberpunk HUD Shapes (2-Layer Clip-Path Outline &
            Glowing Shadows)
          </Text>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Shape 1: Cyber Cut with Top Notch & Accent Dots */}
            <div class="p-6 border border-ruriPrimary/15 bg-ruriVoid/40 flex flex-col gap-4">
              <div class="text-[10px] font-mono opacity-50 uppercase tracking-widest">
                // Cyber Cut (Top Notch & Dots)
              </div>
              <div class="flex flex-wrap gap-4 items-center">
                <Button shape="cyber" variant="info">
                  SYSTEM SECURE
                </Button>
                <Button shape="cyber" variant="success">
                  NOMINAL ACTIVE
                </Button>
              </div>
            </div>

            {/* Shape 2: Tech Stripes & Chamfered Edges */}
            <div class="p-6 border border-ruriPrimary/15 bg-ruriVoid/40 flex flex-col gap-4">
              <div class="text-[10px] font-mono opacity-50 uppercase tracking-widest">
                // Tech Stripes & Chamfers
              </div>
              <div class="flex flex-wrap gap-4 items-center">
                <Button shape="stripes" variant="warning">
                  INITIALIZE LINK
                </Button>
                <Button shape="stripes" variant="info">
                  CONNECT SAT
                </Button>
              </div>
            </div>

            {/* Shape 3: Tactical Side-Bar */}
            <div class="p-6 border border-ruriPrimary/15 bg-ruriVoid/40 flex flex-col gap-4">
              <div class="text-[10px] font-mono opacity-50 uppercase tracking-widest">
                // Tactical Side-Bar Accent
              </div>
              <div class="flex flex-wrap gap-4 items-center">
                <Button shape="side-bar" variant="danger">
                  DATA STREAM_
                </Button>
                <Button shape="side-bar" variant="neutral">
                  SYS.STANDBY
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: HUD Button Shape Geometries */}
        <section class="space-y-6">
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-2 uppercase tracking-widest text-ruriPrimary/80"
          >
            2. Tactical Shape Library (Modular HUD Outlines)
          </Text>

          <div class="flex flex-wrap gap-4 items-center">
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
          </div>
        </section>

        {/* Section 3: Tactical Color Status Variants */}
        <section class="space-y-6">
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-2 uppercase tracking-widest text-ruriPrimary/80"
          >
            3. Tactical Color Status Variants (High-Fidelity Shapes)
          </Text>

          <div class="flex flex-wrap gap-4 items-center">
            <Button variant="default" shape="cyber">
              SYS.PRIMARY
            </Button>
            <Button variant="success" shape="cyber">
              SYS.NOMINAL
            </Button>
            <Button variant="warning" shape="stripes">
              SYS.CAUTION
            </Button>
            <Button variant="danger" shape="side-bar">
              SYS.BREACH
            </Button>
            <Button variant="info" shape="cyber">
              SYS.SYNC
            </Button>
            <Button variant="neutral" shape="stripes">
              SYS.STANDBY
            </Button>
          </div>
        </section>

        {/* Section 4: Interactive Control Matrices & Micro-Animations */}
        <section class="space-y-6">
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-2 uppercase tracking-widest text-ruriPrimary/80"
          >
            4. Interactive Control Matrices & Micro-Animations
          </Text>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Toolbar 1: Command Matrix */}
            <div class="p-5 border border-ruriPrimary/20 bg-ruriVoid/60 flex flex-col gap-4">
              <div class="flex justify-between items-center font-mono text-xs opacity-70 border-b border-ruriPrimary/15 pb-2">
                <span>COMMAND_MATRIX_V1</span>
                <Badge variant="success">READY</Badge>
              </div>
              <div class="flex flex-wrap gap-3 items-center">
                <Button variant="info" shape="cyber">
                  ⚡ EXECUTE PURGE
                </Button>
                <Button variant="warning" shape="grate">
                  RE-INDEX
                </Button>
                <Button variant="neutral" shape="notch">
                  FLUSH BUFFER
                </Button>
              </div>
            </div>

            {/* Toolbar 2: Security Controls */}
            <div class="p-5 border border-ruriPrimary/20 bg-ruriVoid/60 flex flex-col gap-4">
              <div class="flex justify-between items-center font-mono text-xs opacity-70 border-b border-ruriPrimary/15 pb-2">
                <span>TACTICAL_OVERRIDE</span>
                <Badge variant="danger">LOCKED</Badge>
              </div>
              <div class="flex flex-wrap gap-3 items-center">
                <Button variant="danger" shape="cyber" jitter>
                  ⚡ ENGAGE SHIELDS
                </Button>
                <Button variant="success" shape="dots">
                  LOCK VECTOR
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Holographic Frames & CTA */}
        <section class="space-y-6">
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-2 uppercase tracking-widest text-ruriPrimary/80"
          >
            5. Holographic Frames & Call to Action (Cyber & Stripes Formats)
          </Text>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Frame
              variant="cyber"
              title="Targeting Matrix // active_lock"
              class="h-[140px] text-ruriPrimary"
            >
              <div class="flex flex-col gap-2 font-mono text-[11px] opacity-80 py-1">
                <div>SYS.MODE: RADAR_RUN</div>
                <div>VECTOR.LOCK: 142.18 / 0.942</div>
                <div class="text-emerald-500 font-semibold">
                  [TARGET ENGAGED]
                </div>
              </div>
            </Frame>

            <Frame
              variant="stripes"
              title="System Telemetry"
              class="h-[140px] text-ruriPrimary/85"
            >
              <span class="text-xs font-sans tracking-wide py-2 leading-relaxed">
                Cyberpunk frame layout using the signature tech stripes and
                chamfered edges. Fully fluid and styled for high-density HUD
                sub-modules.
              </span>
            </Frame>
          </div>

          <CTA
            title="Synchronize Command Console"
            description="Establish secure websocket uplink to primary node clusters and execute system diagnostics."
          >
            <div class="flex flex-wrap gap-4 justify-center">
              <Button variant="info" shape="cyber">
                ⚡ INITIATE LINK
              </Button>
              <Button variant="neutral" shape="stripes">
                ABSTAIN
              </Button>
            </div>
          </CTA>
        </section>
      </div>
    </Layout>
  );
}

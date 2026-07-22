import { Layout } from "../Layout";
import {
  Panel,
  Text,
  Tabs,
  FAQ,
  Badge,
  Button,
  Progress,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
  Bento,
  BentoItem,
} from "../../index";

export function renderPanelsPage(isNavOpen: boolean, currentPath: string = "") {
  const demoTabs = [
    {
      id: "specs",
      label: "System Specs",
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>PROCESSOR: RURI_CORE_V8 (ACTIVE)</div>
          <div>THREAD LOCKS: NOMINAL (64/64)</div>
          <div>BUS LOAD: 0.04%</div>
        </div>
      ),
    },
    {
      id: "threats",
      label: "Threat Log",
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>FW_WALL: ACTIVE (SECURE)</div>
          <div>INTRUSIONS: 0 DETECTED</div>
          <div class="text-emerald-500">// ALL PROTOCOLS SAFE</div>
        </div>
      ),
    },
    {
      id: "uplink",
      label: "Uplink Sync",
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>BANDWIDTH: 10 Gbps (SAT)</div>
          <div>LATENCY: 14.8 ms (STABLE)</div>
          <div>UPLINK: SYNCHRONIZED</div>
        </div>
      ),
    },
  ];

  const demoFAQ = [
    {
      question: "How are sci-fi panel clip paths rendered?",
      answer:
        "Panel geometries utilize lightweight CSS clip-paths (ruri-clip-sci-fi) combined with non-scaling SVG border vector lines and status tick decals for zero-distortion edge rendering.",
    },
    {
      question: "Can panels be nested and themed?",
      answer:
        "Yes. Panels support shape modes (rectangle, sci-fi, corners), variant color themes (success, warning, danger, info, neutral), header slots, and integrated footers.",
    },
  ];

  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Panel Containers"
      description="Modular HUD panels, sci-fi cut shapes, and tactical status modules."
      pageTitle="Panels - Ruri UI"
    >
      <section class="space-y-12">
        {/* Section 1: Geometric Panel Shapes */}
        <div>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            1. Geometric Shapes (Rectangle, Sci-Fi Tactical Cut, Corner
            Brackets)
          </Text>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Standard Rectangular Panel */}
            <Panel
              shape="rectangle"
              title="Standard HUD Container"
              status="SYS.01 // READY"
            >
              <Text class="text-sm opacity-80 leading-relaxed mb-3">
                Default rectangular HUD panel featuring responsive L-bracket
                corners and CRT scanline backdrop.
              </Text>
              <div class="font-mono text-xs text-ruriPrimary opacity-70">
                shape="rectangle"
              </div>
            </Panel>

            {/* Sci-Fi Tactical Cut Shape with Decals */}
            <Panel
              shape="sci-fi"
              title="Targeting Matrix // active_lock"
              status="RADAR_RUN"
              headerRight={<Badge variant="success">LOCKED</Badge>}
            >
              <div class="flex flex-col gap-2 font-mono text-xs opacity-90 py-1">
                <div>SYS.MODE: RADAR_RUN</div>
                <div>VECTOR.LOCK: 142.18 / 0.942</div>
                <div class="text-emerald-400 font-semibold">
                  [TARGET ENGAGED]
                </div>
              </div>
              <div class="font-mono text-xs text-ruriPrimary opacity-70 mt-3">
                shape="sci-fi"
              </div>
            </Panel>

            {/* Corner Bracket Shape */}
            <Panel
              shape="corners"
              title="Guide Bracket Framework"
              status="GUIDE.MOD"
            >
              <Text class="text-sm opacity-80 leading-relaxed mb-3">
                Thin outer border with reinforced corner guide brackets for
                minimal structural overlays.
              </Text>
              <div class="font-mono text-xs text-ruriPrimary opacity-70">
                shape="corners"
              </div>
            </Panel>
          </div>
        </div>

        {/* Section 2: Tactical Color Variants */}
        <div>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            2. Tactical Color Variants (Status Themes & Glow Effects)
          </Text>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Success Variant */}
            <Panel
              shape="sci-fi"
              variant="success"
              title="Reactor Grid"
              status="NOMINAL"
              glow
            >
              <div class="font-mono text-xs space-y-1">
                <div>CORE TEMP: 310 K</div>
                <div>OUTPUT: 1.21 GW</div>
                <div class="font-bold text-emerald-400">STATE: OPTIMAL</div>
              </div>
            </Panel>

            {/* Warning Variant */}
            <Panel
              shape="sci-fi"
              variant="warning"
              title="Thermal Alert"
              status="HIGH_TEMP"
              glow
            >
              <div class="font-mono text-xs space-y-1">
                <div>HEAT SINK: 89%</div>
                <div>COOLANT: FLOW_RESTRICT</div>
                <div class="font-bold text-amber-400">STATE: CAUTION</div>
              </div>
            </Panel>

            {/* Danger Variant */}
            <Panel
              shape="sci-fi"
              variant="danger"
              title="Breach Detector"
              status="CRITICAL"
              glow
            >
              <div class="font-mono text-xs space-y-1">
                <div>PERIMETER: COMPROMISED</div>
                <div>SECTOR: B-07</div>
                <div class="font-bold text-rose-400">STATE: ALERT ACTIVE</div>
              </div>
            </Panel>

            {/* Info Variant */}
            <Panel
              shape="sci-fi"
              variant="info"
              title="Data Stream"
              status="SYNCING"
              glow
            >
              <div class="font-mono text-xs space-y-1">
                <div>BUFFER: 4.2 MB</div>
                <div>RATE: 120 KB/s</div>
                <div class="font-bold text-cyan-400">STATE: RECEIVING</div>
              </div>
            </Panel>
          </div>
        </div>

        {/* Section 3: Header Actions & Integrated Footers */}
        <div>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            3. Header Action Slots & Integrated HUD Footers
          </Text>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Header Right Slot Panel */}
            <Panel
              shape="rectangle"
              title="Subsystem Controller"
              headerRight={
                <div class="flex gap-2">
                  <Button jitter class="px-2 py-0.5 text-[10px]">
                    PURGE
                  </Button>
                  <Badge variant="success">RUNNING</Badge>
                </div>
              }
              footer={
                <div class="flex justify-between w-full">
                  <span>LAST SYNC: 13:56:02 UTC</span>
                  <span class="text-emerald-400 font-bold">STATUS: OK</span>
                </div>
              }
            >
              <Progress
                value={74}
                label="SUBSYSTEM MEMORY ALLOCATION"
                variant="success"
              />
            </Panel>

            {/* Telemetry Footer Panel */}
            <Panel
              shape="sci-fi"
              variant="info"
              title="Satellite Telemetry"
              status="SATCOM_04"
              footer={
                <div class="flex justify-between w-full">
                  <span>ORBIT: 420 KM</span>
                  <span>SIGNAL: -64 dBm</span>
                </div>
              }
            >
              <Progress
                value={91}
                label="UPLINK BANDWIDTH CAPACITY"
                variant="info"
              />
            </Panel>
          </div>
        </div>

        {/* Section 4: Full-Bleed Viewports & Interactive Modules */}
        <div>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            4. Full-Bleed Data Viewports & Nested Hierarchies
          </Text>

          <div class="space-y-6">
            {/* Full-Bleed Table Panel */}
            <Panel
              shape="rectangle"
              title="Real-Time Audit Trail // Full-Bleed"
              noPadding
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeader>EVENT ID</TableHeader>
                    <TableHeader>TIMESTAMP</TableHeader>
                    <TableHeader>ORIGIN</TableHeader>
                    <TableHeader>STATUS</TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell class="font-bold">EVT_9041</TableCell>
                    <TableCell>13:54:10.02</TableCell>
                    <TableCell>SEC_GATE_01</TableCell>
                    <TableCell>
                      <Badge variant="success">AUTHORIZED</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell class="font-bold">EVT_9042</TableCell>
                    <TableCell>13:55:22.18</TableCell>
                    <TableCell>NODE_ROUTER_X</TableCell>
                    <TableCell>
                      <Badge variant="warning">REROUTED</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell class="font-bold">EVT_9043</TableCell>
                    <TableCell>13:56:01.88</TableCell>
                    <TableCell>PORT_INTRUSION</TableCell>
                    <TableCell>
                      <Badge variant="danger">BLOCKED</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Panel>

            {/* Nested Architectures */}
            <Panel shape="rectangle" title="Nested Tactical Architecture">
              <div class="space-y-4">
                <Text class="text-sm opacity-80 mb-2">
                  Multi-tier hierarchy with nested structural sub-node panels.
                </Text>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Panel
                    shape="sci-fi"
                    title="Sub-node Alpha // Primary"
                    class="bg-black/30"
                  >
                    <Tabs tabs={demoTabs} />
                  </Panel>
                  <Panel
                    shape="corners"
                    title="Sub-node Beta // Secondary"
                    class="bg-black/30"
                  >
                    <FAQ items={demoFAQ} />
                  </Panel>
                </div>
              </div>
            </Panel>
          </div>
        </div>

        {/* Section 5: Bento Grid Layout */}
        <div>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            5. Bento Grid Layout (Mouse-Tracking Spotlights & Asymmetric Spans)
          </Text>

          <Bento>
            {/* Bento Item 1 - Span 2 (Top Left) */}
            <BentoItem
              class="md:col-span-2"
              shape="rectangle"
              title="Command Operations Telemetry"
              status="LIVE_FEED"
              headerRight={<Badge variant="success">ONLINE</Badge>}
              footer={
                <div class="flex justify-between w-full">
                  <span>PACKETS: 1.4 GB/s</span>
                  <span>NODE: CLUSTER_ALPHA</span>
                </div>
              }
            >
              <div class="space-y-4">
                <Text class="text-sm opacity-80 leading-relaxed">
                  Asymmetric 2-column bento cell featuring interactive
                  mouse-tracking spotlight gradient overlay and integrated
                  status footers.
                </Text>
                <Progress
                  value={84}
                  label="PRIMARY MATRIX ALLOCATION"
                  variant="success"
                />
              </div>
            </BentoItem>

            {/* Bento Item 2 - Span 1 (Top Right - Sci-Fi Shaped) */}
            <BentoItem
              shape="sci-fi"
              variant="warning"
              title="Threat Diagnostic"
              status="WARN"
              glow
            >
              <div class="space-y-2 font-mono text-xs opacity-90">
                <div>VAL: 84.1%</div>
                <div>DELTA: +12%</div>
                <div class="text-amber-400 font-bold">[WARN_LEVEL_2]</div>
              </div>
            </BentoItem>

            {/* Bento Item 3 - Span 1 (Bottom Left - Sci-Fi Shaped) */}
            <BentoItem
              shape="sci-fi"
              variant="info"
              title="Satcom Relay"
              status="STABLE"
              glow
            >
              <div class="space-y-2 font-mono text-xs opacity-90">
                <div>LINK: SAT_09</div>
                <div>FREQ: 14.2 GHz</div>
                <div class="text-cyan-400 font-bold">[SIGNAL OK]</div>
              </div>
            </BentoItem>

            {/* Bento Item 4 - Span 2 (Bottom Right) */}
            <BentoItem
              class="md:col-span-2"
              shape="rectangle"
              title="Hardware Sub-Nodes // Consolidated"
              status="ALL_SYS"
            >
              <Tabs tabs={demoTabs} />
            </BentoItem>
          </Bento>
        </div>
      </section>
    </Layout>
  );
}

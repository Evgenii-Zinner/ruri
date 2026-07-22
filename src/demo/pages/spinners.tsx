import { Layout } from "../Layout";
import { Text, Hero, Panel, Spinner, Button } from "../../index";

export function renderSpinnersPage(
  isNavOpen: boolean,
  currentPath: string = "",
) {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Spinners & Loaders"
      description="Vector-sharp flat 2D cybernetic spinners and telemetry progress feedback."
      pageTitle="Spinners - Ruri UI"
    >
      <div class="space-y-12">
        <Hero
          title="Telemetry Loaders & Cybernetic Spinners"
          description="Vector-sharp, zero-runtime 2D flat indicators engineered for async state feedback, telemetry stream loading, and process status indicators."
        />

        <div class="grid grid-cols-1 gap-12">
          {/* Section 1: Spinner Variants */}
          <Panel title="Vector Flat Spinner Variants">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-4">
              <div class="flex flex-col items-center justify-center p-6 border border-white/10 bg-black/20 rounded gap-4 text-center">
                <Spinner variant="default" size="lg" />
                <Text class="text-xs font-mono opacity-70 uppercase tracking-wider">
                  // Default Radar Segment
                </Text>
              </div>

              <div class="flex flex-col items-center justify-center p-6 border border-white/10 bg-black/20 rounded gap-4 text-center">
                <Spinner variant="hex" size="lg" />
                <Text class="text-xs font-mono opacity-70 uppercase tracking-wider">
                  // Counter-Rotating Hex
                </Text>
              </div>

              <div class="flex flex-col items-center justify-center p-6 border border-white/10 bg-black/20 rounded gap-4 text-center">
                <Spinner variant="pulse" size="lg" />
                <Text class="text-xs font-mono opacity-70 uppercase tracking-wider">
                  // Quantum Core Pulse
                </Text>
              </div>

              <div class="flex flex-col items-center justify-center p-6 border border-white/10 bg-black/20 rounded gap-4 text-center">
                <Spinner variant="orbit" size="lg" />
                <Text class="text-xs font-mono opacity-70 uppercase tracking-wider">
                  // Perimeter Orbit
                </Text>
              </div>
            </div>
          </Panel>

          {/* Section 2: Scale Hierarchy */}
          <Panel title="Scale Hierarchy (SM to XL)">
            <div class="flex flex-wrap items-center justify-around gap-8 py-6">
              <div class="flex flex-col items-center gap-3">
                <Spinner size="sm" />
                <Text class="text-xs font-mono opacity-60">Small (24px)</Text>
              </div>

              <div class="flex flex-col items-center gap-3">
                <Spinner size="md" />
                <Text class="text-xs font-mono opacity-60">Medium (40px)</Text>
              </div>

              <div class="flex flex-col items-center gap-3">
                <Spinner size="lg" />
                <Text class="text-xs font-mono opacity-60">Large (64px)</Text>
              </div>

              <div class="flex flex-col items-center gap-3">
                <Spinner size="xl" />
                <Text class="text-xs font-mono opacity-60">
                  Extra Large (96px)
                </Text>
              </div>
            </div>
          </Panel>

          {/* Section 3: Telemetry Labeled Loaders */}
          <Panel title="Labeled System Process Feedback">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="p-6 border border-ruriPrimary/20 bg-ruriPrimary/5 rounded flex items-center justify-center">
                <Spinner
                  variant="default"
                  size="md"
                  label="SYS.SYNC // 98.4%"
                />
              </div>

              <div class="p-6 border border-emerald-500/20 bg-emerald-500/5 rounded flex items-center justify-center text-emerald-400">
                <Spinner
                  variant="hex"
                  size="md"
                  label="NET.BUFFER // STREAMING"
                  class="text-emerald-400"
                />
              </div>

              <div class="p-6 border border-amber-500/20 bg-amber-500/5 rounded flex items-center justify-center text-amber-400">
                <Spinner
                  variant="pulse"
                  size="md"
                  label="DECRYPTING MATRIX"
                  class="text-amber-400"
                />
              </div>
            </div>
          </Panel>

          {/* Section 4: Interactive Button Loading State */}
          <Panel title="Async Button & Action State Loading">
            <div class="flex flex-wrap items-center gap-6 py-2">
              <Button variant="info" class="flex items-center gap-3">
                <Spinner size="sm" />
                <span>SYNCHRONIZING...</span>
              </Button>

              <Button
                shape="cyber"
                variant="success"
                class="flex items-center gap-3"
              >
                <Spinner size="sm" variant="hex" class="text-emerald-400" />
                <span>UPLOADING PAYLOAD</span>
              </Button>

              <Button
                shape="stripes"
                variant="danger"
                class="flex items-center gap-3"
              >
                <Spinner size="sm" variant="pulse" class="text-rose-400" />
                <span>PURGING CACHE</span>
              </Button>
            </div>
          </Panel>
        </div>
      </div>
    </Layout>
  );
}

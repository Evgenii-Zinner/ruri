import { Layout } from '../Layout'
import { Text, Hero, Panel, Spinner, Button, Stack, Grid, Cluster } from '../../index'

export function renderSpinnersPage(isNavOpen: boolean, currentPath: string = '') {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Spinners & Loaders"
      description="Vector-sharp flat 2D cybernetic spinners and telemetry progress feedback."
      pageTitle="Spinners - Ruri UI"
    >
      <Stack gap={12}>
        <Hero
          title="Telemetry Loaders & Cybernetic Spinners"
          description="Vector-sharp, zero-runtime 2D flat indicators engineered for async state feedback, telemetry stream loading, and process status indicators."
        />

        <Stack gap={12}>
          {/* Section 1: Spinner Variants */}
          <Panel title="Vector Flat Spinner Variants">
            <Grid cols={{ sm: 1, md: 2, lg: 4 }} gap={8} class="py-4">
              <Stack
                align="center"
                justify="center"
                gap={4}
                class="p-6 border border-ruriOutline bg-ruriVoid/20 rounded text-center"
              >
                <Spinner variant="default" size="lg" />
                <Text font="mono" size="xs" opacity={70} transform="uppercase" tracking="wider">
                  // Default Radar Segment
                </Text>
              </Stack>

              <Stack
                align="center"
                justify="center"
                gap={4}
                class="p-6 border border-ruriOutline bg-ruriVoid/20 rounded text-center"
              >
                <Spinner variant="hex" size="lg" />
                <Text font="mono" size="xs" opacity={70} transform="uppercase" tracking="wider">
                  // Counter-Rotating Hex
                </Text>
              </Stack>

              <Stack
                align="center"
                justify="center"
                gap={4}
                class="p-6 border border-ruriOutline bg-ruriVoid/20 rounded text-center"
              >
                <Spinner variant="pulse" size="lg" />
                <Text font="mono" size="xs" opacity={70} transform="uppercase" tracking="wider">
                  // Quantum Core Pulse
                </Text>
              </Stack>

              <Stack
                align="center"
                justify="center"
                gap={4}
                class="p-6 border border-ruriOutline bg-ruriVoid/20 rounded text-center"
              >
                <Spinner variant="orbit" size="lg" />
                <Text font="mono" size="xs" opacity={70} transform="uppercase" tracking="wider">
                  // Perimeter Orbit
                </Text>
              </Stack>
            </Grid>
          </Panel>

          {/* Section 2: Scale Hierarchy */}
          <Panel title="Scale Hierarchy (SM to XL)">
            <Cluster justify="around" gap={8} class="py-6">
              <Stack align="center" gap={3}>
                <Spinner size="sm" />
                <Text font="mono" size="xs" opacity={60}>
                  Small (24px)
                </Text>
              </Stack>

              <Stack align="center" gap={3}>
                <Spinner size="md" />
                <Text font="mono" size="xs" opacity={60}>
                  Medium (40px)
                </Text>
              </Stack>

              <Stack align="center" gap={3}>
                <Spinner size="lg" />
                <Text font="mono" size="xs" opacity={60}>
                  Large (64px)
                </Text>
              </Stack>

              <Stack align="center" gap={3}>
                <Spinner size="xl" />
                <Text font="mono" size="xs" opacity={60}>
                  Extra Large (96px)
                </Text>
              </Stack>
            </Cluster>
          </Panel>

          {/* Section 3: Telemetry Labeled Loaders */}
          <Panel title="Labeled System Process Feedback">
            <Grid cols={{ sm: 1, md: 3 }} gap={6}>
              <Stack
                align="center"
                justify="center"
                class="p-6 border border-ruriPrimary/20 bg-ruriPrimary/5 rounded text-ruriPrimary"
              >
                <Spinner variant="default" size="md" label="SYS.SYNC // 98.4%" />
              </Stack>

              <Stack
                align="center"
                justify="center"
                class="p-6 border border-ruriSuccess/20 bg-ruriSuccess/5 rounded text-ruriSuccess"
              >
                <Spinner variant="hex" size="md" label="NET.BUFFER // STREAMING" />
              </Stack>

              <Stack
                align="center"
                justify="center"
                class="p-6 border border-ruriWarning/20 bg-ruriWarning/5 rounded text-ruriWarning"
              >
                <Spinner variant="pulse" size="md" label="DECRYPTING MATRIX" />
              </Stack>
            </Grid>
          </Panel>

          {/* Section 4: Interactive Button Loading State */}
          <Panel title="Async Button & Action State Loading">
            <Cluster gap={6} class="py-2">
              <Button variant="info">
                <Cluster gap={3}>
                  <Spinner size="sm" />
                  <span>SYNCHRONIZING...</span>
                </Cluster>
              </Button>

              <Button shape="cyber" variant="success">
                <Cluster gap={3}>
                  <Spinner size="sm" variant="hex" class="text-ruriSuccess" />
                  <span>UPLOADING PAYLOAD</span>
                </Cluster>
              </Button>

              <Button shape="stripes" variant="danger">
                <Cluster gap={3}>
                  <Spinner size="sm" variant="pulse" class="text-ruriDanger" />
                  <span>PURGING CACHE</span>
                </Cluster>
              </Button>
            </Cluster>
          </Panel>
        </Stack>
      </Stack>
    </Layout>
  )
}

import { Layout } from '../Layout'
import { Text, Bento, BentoItem, Chart, MetricCard, Stack, Section, Box } from '../../index'

export function renderGraphsPage(isNavOpen: boolean, currentPath: string = '') {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Telemetry & Diagrams"
      description="Comprehensive testing ground for all chart types, multi-series data, and performance stress tests powered by µPlot."
      pageTitle="Graphs - Ruri UI"
    >
      <Stack gap={16}>
        {/* Mouse Tracking & Crosshair Sync */}
        <Section category="Mouse-Tracked & Synchronized Telemetry (X-Axis Crosshair & Tooltips)">
          <Bento>
            <BentoItem title="Processor Core Load (Synced Group A)">
              <Text size="xs" opacity={70} class="mb-2">
                Hover to track closest X-axis point. Synchronized with Memory Array.
              </Text>
              <Box class="mt-4">
                <Chart
                  data={[
                    [12, 18, 35, 42, 28, 55, 62, 48, 70, 65, 82, 90],
                    [25, 30, 45, 38, 50, 42, 58, 64, 52, 75, 70, 85]
                  ]}
                  type="line"
                  height={180}
                  syncGroup="telemetry-sync"
                  seriesLabels={['CPU Core 0', 'GPU Engine']}
                  colors={['rgb(0, 195, 255)', 'rgb(168, 85, 247)']}
                  fillOpacities={[0.2, 0.1]}
                  showAxes={true}
                  showGrid={true}
                />
              </Box>
            </BentoItem>

            <BentoItem title="Memory & Network Throughput (Synced Group A)">
              <Text size="xs" opacity={70} class="mb-2">
                Locks to exact same X-point simultaneously with vertical crosshair.
              </Text>
              <Box class="mt-4">
                <Chart
                  data={[
                    [4.2, 4.8, 5.5, 6.1, 5.8, 7.2, 7.8, 8.4, 9.1, 8.9, 9.8, 11.2],
                    [120, 210, 180, 340, 290, 450, 410, 520, 480, 610, 590, 720]
                  ]}
                  type="line"
                  height={180}
                  syncGroup="telemetry-sync"
                  seriesLabels={['VRAM (GB)', 'Net (Mbps)']}
                  colors={['rgb(16, 185, 129)', 'rgb(245, 158, 11)']}
                  fillOpacities={[0.25, 0.15]}
                  dualAxis={true}
                  showAxes={true}
                  showGrid={true}
                />
              </Box>
            </BentoItem>
          </Bento>
        </Section>

        {/* Line Charts */}
        <Section category="Standard Line & Multi-Series Charts">
          <Bento>
            <BentoItem title="Single Line (Default Color)">
              <Box class="mt-4">
                <Chart
                  data={[10, 15, 13, 20, 18, 25, 22, 30]}
                  type="line"
                  height={150}
                  seriesLabels={['Primary Stream']}
                />
              </Box>
            </BentoItem>
            <BentoItem title="Single Line (Custom Color)">
              <Box class="mt-4">
                <Chart
                  data={[30, 22, 25, 18, 20, 13, 15, 10]}
                  type="line"
                  height={150}
                  colors={['rgb(244, 63, 94)']} // Rose color
                  seriesLabels={['Thermal Variance']}
                />
              </Box>
            </BentoItem>
            <BentoItem title="Multi-Line (Auto Colors)" class="md:col-span-2">
              <Box class="mt-4">
                <Chart
                  data={[
                    [5, 10, 15, 20, 25, 30, 35, 40],
                    [40, 35, 30, 25, 20, 15, 10, 5],
                    [20, 25, 20, 30, 15, 35, 10, 40]
                  ]}
                  type="line"
                  height={200}
                  seriesLabels={['Alpha Cluster', 'Beta Cluster', 'Gamma Cluster']}
                  fillOpacities={[0, 0, 0]} // Transparent fill to show only lines
                />
              </Box>
            </BentoItem>
            <BentoItem title="Stress Test (10,000 Points)" class="md:col-span-2">
              <Text size="xs" opacity={70} class="mb-4">
                Verifying µPlot's performance capabilities with a large dataset.
              </Text>
              <Box class="mt-4" id="stress-test-container">
                <Text size="xs" opacity={50} italic>
                  Generating 10k points on mount...
                </Text>
                <script
                  dangerouslySetInnerHTML={{
                    __html: `
                  (function() {
                    // Defer execution slightly to not block initial render
                    setTimeout(() => {
                      const container = document.getElementById('stress-test-container');
                      if (!container) return;

                      const dataCount = 10000;
                      const data = new Array(dataCount);
                      let val = 0;
                      for (let i = 0; i < dataCount; i++) {
                        val += (Math.random() - 0.5) * 10;
                        data[i] = val;
                      }

                      // Generate the HTML for the chart manually to bypass server-side rendering limitation for dynamic large data
                      container.innerHTML = '<div id="uplot-stress" class="ruri-uplot-chart w-full h-[200px]" data-chart-type="line" data-chart-colors=\\'["rgb(244, 63, 94)"]\\' data-chart-fill-opacities="[0]"></div>';

                      // Wait for DOM update
                      setTimeout(() => {
                         const el = document.getElementById('uplot-stress');
                         if(el) {
                           el.setAttribute('data-chart-data', JSON.stringify(data));
                           // The initCharts function runs on DOMContentLoaded, we need to manually init this one
                           if(window.uPlot) {
                             const xValues = data.map((_, i) => i);
                             const chartData = [xValues, data];
                             const opts = {
                                width: el.clientWidth || 300,
                                height: 200,
                                axes: [{ show: false }, { show: false }],
                                legend: { show: false },
                                cursor: { show: false },
                                series: [{}, { stroke: 'rgb(244, 63, 94)', fill: undefined, width: 1, paths: window.uPlot.paths.spline() }],
                                padding: [0, 0, 0, 0]
                             };
                             new window.uPlot(opts, chartData, el);
                           }
                         }
                      }, 50);

                    }, 100);
                  })();
                `
                  }}
                />
              </Box>
            </BentoItem>
          </Bento>
        </Section>

        {/* Area & Bar Charts */}
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Area & Bar Charts
          </Text>
          <Bento class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BentoItem title="Area Chart (Varying Opacity)">
              <div class="mt-4">
                <Chart
                  data={[
                    [10, 30, 20, 50, 40, 70],
                    [5, 15, 10, 25, 20, 35]
                  ]}
                  type="line"
                  height={150}
                  colors={['rgb(16, 185, 129)', 'rgb(0, 195, 255)']} // Emerald, Cyan
                  fillOpacities={[0.5, 0.2]}
                />
              </div>
            </BentoItem>
            <BentoItem title="Standard Bar Chart">
              <div class="mt-4">
                <Chart data={[45, 25, 60, 35, 80, 50]} type="bar" height={150} />
              </div>
            </BentoItem>
            <BentoItem title="Multi-Series Bar Chart" class="md:col-span-2">
              <div class="mt-4">
                <Chart
                  data={[
                    [20, 40, 30, 60, 50],
                    [30, 20, 50, 40, 70]
                  ]}
                  type="bar"
                  height={200}
                  colors={['rgb(245, 158, 11)', 'rgb(0, 195, 255)']} // Amber, Cyan
                  fillOpacities={[0.6, 0.6]}
                />
              </div>
            </BentoItem>
          </Bento>
        </section>

        {/* Live Data & Stress Testing */}
        <Section category="Performance & Live Simulation">
          <Bento>
            <BentoItem title="Telemetry Endpoint Polling (HTMX)">
              <Text size="xs" opacity={70} class="mb-4">
                Using MetricCard component to poll /api/metrics endpoints.
              </Text>
              <Box class="mt-4">
                <MetricCard
                  id="live-cpu-metric"
                  label="CPU load // LIVE"
                  value="14.2"
                  unit="%"
                  progress={14}
                  hx-get="/api/metrics"
                  hx-trigger="every 4s"
                  hx-swap="outerHTML"
                />
              </Box>
            </BentoItem>

            <BentoItem title="Live Data Stream (Client Simulation)">
              <Text size="xs" opacity={70} class="mb-4">
                Simulating high-frequency data push via client script.
              </Text>
              <Box class="mt-4">
                <Chart
                  id="live-chart-demo"
                  data={[Array(50).fill(0)]}
                  type="line"
                  height={200}
                  colors={['rgb(16, 185, 129)']}
                  fillOpacities={[0.1]}
                />
                <script
                  dangerouslySetInnerHTML={{
                    __html: `
                  (function() {
                    let data = Array(50).fill(0);
                    const timer = setInterval(() => {
                      if (!window.ruriCharts || !window.ruriCharts['live-chart-demo']) return;

                      const chart = window.ruriCharts['live-chart-demo'];
                      if (!chart.root || !document.body.contains(chart.root)) {
                        clearInterval(timer);
                        return;
                      }

                      data.shift();
                      data.push(Math.random() * 100);

                      const xValues = data.map((_, i) => i);
                      try {
                        chart.setData([xValues, data]);
                      } catch (_) {}
                    }, 500);
                  })();
                `
                  }}
                />
              </Box>
            </BentoItem>
          </Bento>
        </Section>
      </Stack>
    </Layout>
  )
}

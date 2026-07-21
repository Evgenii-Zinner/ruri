import {
  Nav,
  Text,
  ThemeToggle,
  ThemeScript,
  MotionToggle,
  Hero,
  Bento,
  BentoItem,
  Chart
} from '../index'

export function renderDiagramsPage(isNavOpen: boolean) {
  const links = [
    { href: '/', label: 'Systems' },
    { href: '/diagrams', label: 'Telemetry (Diagrams)' },
    { href: '#', label: 'Diagnostics' }
  ]

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Ruri UI - Diagrams & Telemetry</title>
        <ThemeScript />
        <script type="module" src="/src/client/main.ts"></script>
        <script src="https://unpkg.com/htmx.org@1.9.10"></script>
      </head>
      <body class={`${isNavOpen ? 'nav-open' : ''}`.trim()}>
        <Nav
          brand={<Text as="span" class="font-light tracking-widest text-sm font-sans uppercase text-ruriPrimary">🌌 Ruri.sys</Text>}
          links={links}
        >
          <ThemeToggle class="ml-4" />
          <MotionToggle class="ml-2" />
        </Nav>

        <Hero
          title="Telemetry & Diagrams"
          description="Comprehensive testing ground for all chart types, multi-series data, and performance stress tests powered by µPlot."
        >
        </Hero>

        <main class="max-w-7xl mx-auto px-6 mt-12 pb-16 space-y-16">
          {/* Line Charts */}
          <section>
            <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Line Charts
            </Text>
            <Bento class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BentoItem title="Single Line (Default Color)">
                <div class="mt-4">
                  <Chart
                    data={[10, 15, 13, 20, 18, 25, 22, 30]}
                    type="line"
                    height={150}
                  />
                </div>
              </BentoItem>
              <BentoItem title="Single Line (Custom Color)">
                <div class="mt-4">
                  <Chart
                    data={[30, 22, 25, 18, 20, 13, 15, 10]}
                    type="line"
                    height={150}
                    colors={['rgb(244, 63, 94)']} // Rose color
                  />
                </div>
              </BentoItem>
              <BentoItem title="Multi-Line (Auto Colors)" class="md:col-span-2">
                <div class="mt-4">
                  <Chart
                    data={[
                      [5, 10, 15, 20, 25, 30, 35, 40],
                      [40, 35, 30, 25, 20, 15, 10, 5],
                      [20, 25, 20, 30, 15, 35, 10, 40]
                    ]}
                    type="line"
                    height={200}
                    fillOpacities={[0, 0, 0]} // Transparent fill to show only lines
                  />
                </div>
              </BentoItem>
              <BentoItem title="Stress Test (10,000 Points)">
                <Text class="text-xs opacity-70 mb-4">Verifying µPlot's performance capabilities with a large dataset.</Text>
                <div class="mt-4" id="stress-test-container">
                  <Text class="text-xs opacity-50 italic">Generating 10k points on mount...</Text>
                  <script dangerouslySetInnerHTML={{ __html: `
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
                  `}} />
                </div>
              </BentoItem>
            </Bento>
          </section>

          {/* Area & Bar Charts */}
          <section>
            <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Area, Bar & Dual-Axis Charts
            </Text>
            <Bento class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BentoItem title="Area Chart (Tooltips & Axes)">
                <div class="mt-4">
                  <Chart
                    data={[
                      [10, 30, 20, 50, 40, 70],
                      [5, 15, 10, 25, 20, 35]
                    ]}
                    type="line"
                    height={150}
                    colors={['rgb(16, 185, 129)', 'rgb(0, 195, 255)']}
                    fillOpacities={[0.5, 0.2]}
                    showAxes={true}
                    showTooltip={true}
                  />
                </div>
              </BentoItem>
              <BentoItem title="Standard Bar Chart (Legend)">
                <div class="mt-4">
                  <Chart
                    data={[45, 25, 60, 35, 80, 50]}
                    type="bar"
                    height={150}
                    showLegend={true}
                  />
                </div>
              </BentoItem>
              <BentoItem title="Dual Y-Axis (Clicks vs Impressions)" class="md:col-span-2">
                <Text class="text-xs opacity-70 mb-4">Comparing metrics with different scales (Left: 0-3, Right: 0-300).</Text>
                <div class="mt-4">
                  <Chart
                    data={[
                      [0, 0, 1.5, 3, 0, 0, 0, 1, 0, 0, 0.2, 0, 0, 0], // Clicks (Low scale)
                      [0, 10, 15, 250, 10, 5, 20, 30, 5, 10, 15, 5, 10, 5] // Impressions (High scale)
                    ]}
                    type="line"
                    height={200}
                    colors={['rgb(244, 63, 94)', 'rgb(0, 195, 255)']}
                    fillOpacities={[0, 0]}
                    showAxes={true}
                    showGrid={true}
                    dualAxis={true}
                    showTooltip={true}
                    showLegend={true}
                  />
                </div>
              </BentoItem>
            </Bento>
          </section>

          {/* Live Data & Stress Testing */}
          <section>
            <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Performance & Live Simulation
            </Text>
            <Bento class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BentoItem title="Continuous Data Stream (Live Mode)">
                <Text class="text-xs opacity-70 mb-4">Smooth continuous sliding via time-based axes. Eliminates jumping.</Text>
                <div class="mt-4">
                  <Chart
                    id="live-chart-demo"
                    data={[
                      Array(50).fill(50), 
                      Array(50).fill(25)
                    ]}
                    type="line"
                    height={200}
                    colors={['rgb(16, 185, 129)', 'rgb(245, 158, 11)']}
                    fillOpacities={[0.1, 0.1]}
                    liveMode={true}
                    showAxes={true}
                    showGrid={true}
                    showTooltip={true}
                  />
                </div>
              </BentoItem>
            </Bento>
          </section>
        </main>
      </body>
    </html>
  )
}

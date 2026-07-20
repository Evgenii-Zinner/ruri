import {
  RuriNav,
  RuriText,
  RuriThemeToggle,
  RuriThemeScript,
  RuriMotionToggle,
  RuriHero,
  RuriBento,
  RuriBentoItem,
  RuriChart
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
        <RuriThemeScript />
        <script type="module" src="/src/client/main.ts"></script>
        <script src="https://unpkg.com/htmx.org@1.9.10"></script>
      </head>
      <body class={`${isNavOpen ? 'nav-open' : ''}`.trim()}>
        <RuriNav
          brand={<RuriText as="span" class="font-light tracking-widest text-sm font-sans uppercase text-ruriPrimary">🌌 Ruri.sys</RuriText>}
          links={links}
        >
          <RuriThemeToggle class="ml-4" />
          <RuriMotionToggle class="ml-2" />
        </RuriNav>

        <RuriHero
          title="Telemetry & Diagrams"
          description="Comprehensive testing ground for all chart types, multi-series data, and performance stress tests powered by µPlot."
        >
        </RuriHero>

        <main class="max-w-7xl mx-auto px-6 mt-12 pb-16 space-y-16">
          {/* Line Charts */}
          <section>
            <RuriText as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Line Charts
            </RuriText>
            <RuriBento class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RuriBentoItem title="Single Line (Default Color)">
                <div class="mt-4">
                  <RuriChart
                    data={[10, 15, 13, 20, 18, 25, 22, 30]}
                    type="line"
                    height={150}
                  />
                </div>
              </RuriBentoItem>
              <RuriBentoItem title="Single Line (Custom Color)">
                <div class="mt-4">
                  <RuriChart
                    data={[30, 22, 25, 18, 20, 13, 15, 10]}
                    type="line"
                    height={150}
                    colors={['rgb(244, 63, 94)']} // Rose color
                  />
                </div>
              </RuriBentoItem>
              <RuriBentoItem title="Multi-Line (Auto Colors)" class="md:col-span-2">
                <div class="mt-4">
                  <RuriChart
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
              </RuriBentoItem>
              <RuriBentoItem title="Stress Test (10,000 Points)">
                <RuriText class="text-xs opacity-70 mb-4">Verifying µPlot's performance capabilities with a large dataset.</RuriText>
                <div class="mt-4" id="stress-test-container">
                  <RuriText class="text-xs opacity-50 italic">Generating 10k points on mount...</RuriText>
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
              </RuriBentoItem>
            </RuriBento>
          </section>

          {/* Area & Bar Charts */}
          <section>
            <RuriText as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Area & Bar Charts
            </RuriText>
            <RuriBento class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RuriBentoItem title="Area Chart (Varying Opacity)">
                <div class="mt-4">
                  <RuriChart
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
              </RuriBentoItem>
              <RuriBentoItem title="Standard Bar Chart">
                <div class="mt-4">
                  <RuriChart
                    data={[45, 25, 60, 35, 80, 50]}
                    type="bar"
                    height={150}
                  />
                </div>
              </RuriBentoItem>
              <RuriBentoItem title="Multi-Series Bar Chart" class="md:col-span-2">
                <div class="mt-4">
                  <RuriChart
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
              </RuriBentoItem>
            </RuriBento>
          </section>

          {/* Live Data & Stress Testing */}
          <section>
            <RuriText as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Performance & Live Simulation
            </RuriText>
            <RuriBento class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RuriBentoItem title="Live Data Stream (Client Simulation)">
                <RuriText class="text-xs opacity-70 mb-4">Simulating high-frequency data push via client script.</RuriText>
                <div class="mt-4">
                  <RuriChart
                    id="live-chart-demo"
                    data={[Array(50).fill(0)]}
                    type="line"
                    height={200}
                    colors={['rgb(16, 185, 129)']}
                    fillOpacities={[0.1]}
                  />
                  <script dangerouslySetInnerHTML={{ __html: `
                    (function() {
                      let data = Array(50).fill(0);
                      setInterval(() => {
                        if (!window.ruriCharts || !window.ruriCharts['live-chart-demo']) return;

                        data.shift();
                        data.push(Math.random() * 100);

                        const chart = window.ruriCharts['live-chart-demo'];
                        const xValues = data.map((_, i) => i);
                        chart.setData([xValues, data]);
                      }, 500);
                    })();
                  `}} />
                </div>
              </RuriBentoItem>
            </RuriBento>
          </section>
        </main>
      </body>
    </html>
  )
}

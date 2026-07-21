import { Hono } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import { renderDiagramsPage } from './diagrams'
import {
  Panel,
  Text,
  Button,
  ThemeToggle,
  ThemeScript,
  Nav,
  Hero,
  Bento,
  BentoItem,
  Frame,
  Tabs,
  MetricCard,
  Badge,
  Input,
  Textarea,
  Checkbox,
  Switch,
  Slider,
  Separator,
  Progress,
  Dialog,
  Avatar,
  List,
  ListItem,
  Spinner,
  FAQ,
  CTA,
  MotionToggle,
  Chart,
  Footer
} from '../index'

const app = new Hono()

function renderPage(isNavOpen: boolean) {
  const links = [
    { href: '/', label: 'Systems' },
    { href: '/diagrams', label: 'Telemetry' },
    { href: '#', label: 'Diagnostics' }
  ]

  const demoTabs = [
    {
      id: 'specs',
      label: 'System Specs',
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>PROCESSOR: RURI_CORE_V8 (ACTIVE)</div>
          <div>THREAD LOCKS: NOMINAL (64/64)</div>
          <div>BUS LOAD: 0.04%</div>
        </div>
      )
    },
    {
      id: 'threats',
      label: 'Threat Log',
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>FW_WALL: ACTIVE (SECURE)</div>
          <div>INTRUSIONS: 0 DETECTED</div>
          <div class="text-emerald-500">// ALL PROTOCOLS SAFE</div>
        </div>
      )
    },
    {
      id: 'uplink',
      label: 'Uplink Sync',
      content: (
        <div class="space-y-2 font-mono text-xs opacity-80">
          <div>BANDWIDTH: 10 Gbps (SAT)</div>
          <div>LATENCY: 14.8 ms (STABLE)</div>
          <div>UPLINK: SYNCHRONIZED</div>
        </div>
      )
    }
  ]

  const demoFAQ = [
    {
      question: "How is diagnostic telemetry compiled?",
      answer: "Diagnostic telemetry vectors are compiled directly by server-side Hono handlers and rendered in low-overhead markup. Segmented bars animate purely using browser CSS transitions."
    },
    {
      question: "Is there any client-side runtime overhead?",
      answer: "No. All core elements are styled natively in CSS and render without heavy bundle loads. Interactive toggles leverage native HTML states like details/summary and event delegation."
    }
  ]

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Ruri UI Demo</title>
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
          title="Tactical Grid Interface"
          description="A zero-overhead cybernetic layout engine built for high-performance server-first applications."
        >
          <Button>Initialize Systems</Button>
          <Button class="opacity-80">Sync Terminal</Button>
        </Hero>

        <main class="max-w-7xl mx-auto px-6 mt-12 pb-16">
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">Diagnostic Bento Grid</Text>
          <Bento class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BentoItem title="Core Processor Status" class="md:col-span-2">
              <Text class="mb-4">
                Primary node telemetry running at nominal parameters. All thread schedulers verified.
              </Text>
              <Panel title="Telemetry Stream" class="bg-black/25">
                <Text class="font-mono text-xs opacity-75">CPU LOAD: 14.2% | MEM: 4.8GB / 16.0GB</Text>
              </Panel>
            </BentoItem>
            
            <BentoItem title="Memory Matrix">
              <Text class="mb-4">
                Virtual vectors mapped and ready for alignment logic.
              </Text>
              <Button class="w-full text-xs">Purge Cache</Button>
            </BentoItem>

            <BentoItem title="Log Terminal">
              <Text class="text-sm font-mono">
                [03:42:18] SYS: Init phase 1 complete.
                <br />
                [03:50:34] NET: Handshake successful.
              </Text>
            </BentoItem>

            <BentoItem title="Active Systems" class="md:col-span-2">
              <Text>
                Holographic design tokens injected successfully. APCA contrast ratios evaluated at AAA pass standard on dark mode themes.
              </Text>
            </BentoItem>
          </Bento>

          {/* Sci-Fi Frame Outlines Gallery */}
          <section class="mt-16">
            <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Holographic Responsive Outlines (SVG)
            </Text>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left & Middle Column: Underline Chamfer Variant with different colors */}
              <div class="lg:col-span-2 space-y-6">
                <Text as="h3" class="text-xs font-mono opacity-50 uppercase tracking-wider mb-2">
                  // Variant: Underline Chamfer (Left: Plain / Right: Filled Pattern)
                </Text>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Underline Plain Buttons */}
                  <div class="space-y-4">
                    {/* Cyan */}
                    <Frame variant="chamfer" class="text-[#00c3ff] h-[38px]" bgClass="bg-transparent shadow-none" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Cyan]
                      </span>
                    </Frame>

                    {/* Amber */}
                    <Frame variant="chamfer" class="text-[#f59e0b] h-[38px]" bgClass="bg-transparent shadow-none" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Amber]
                      </span>
                    </Frame>

                    {/* Emerald */}
                    <Frame variant="chamfer" class="text-[#10b981] h-[38px]" bgClass="bg-transparent shadow-none" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Emerald]
                      </span>
                    </Frame>

                    {/* Rose */}
                    <Frame variant="chamfer" class="text-[#f43f5e] h-[38px]" bgClass="bg-transparent shadow-none" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Rose]
                      </span>
                    </Frame>
                  </div>

                  {/* Underline Filled Buttons */}
                  <div class="space-y-4">
                    {/* Cyan Filled */}
                    <Frame variant="chamfer" class="text-[#00c3ff] h-[38px]" bgClass="bg-current/10" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Cyan]
                      </span>
                    </Frame>

                    {/* Amber Filled */}
                    <Frame variant="chamfer" class="text-[#f59e0b] h-[38px]" bgClass="bg-current/10" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Amber]
                      </span>
                    </Frame>

                    {/* Emerald Filled */}
                    <Frame variant="chamfer" class="text-[#10b981] h-[38px]" bgClass="bg-current/10" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Emerald]
                      </span>
                    </Frame>

                    {/* Rose Filled */}
                    <Frame variant="chamfer" class="text-[#f43f5e] h-[38px]" bgClass="bg-current/10" contentClass="py-0 px-6 flex items-center justify-center">
                      <span class="text-xs font-mono uppercase tracking-widest text-center cursor-pointer select-none">
                        Accept Terms [Rose]
                      </span>
                    </Frame>
                  </div>
                </div>
              </div>

              {/* Right Column: Complex Sci-Fi / HUD Layout and Minimal Corners */}
              <div class="space-y-6">
                <Text as="h3" class="text-xs font-mono opacity-50 uppercase tracking-wider mb-2">
                  // Variant: Sci-Fi HUD & Corners
                </Text>

                <div class="space-y-4">
                  {/* Sci-Fi HUD outline with custom status */}
                  <Frame variant="sci-fi" title="Targeting Matrix // active_lock" class="text-ruriPrimary">
                    <div class="flex flex-col gap-2 font-mono text-[11px] opacity-80 py-1">
                      <div>SYS.MODE: RADAR_RUN</div>
                      <div>VECTOR.LOCK: 142.18 / 0.942</div>
                      <div class="text-emerald-500 font-semibold">[TARGET ENGAGED]</div>
                    </div>
                  </Frame>

                  {/* Minimal corners outline */}
                  <Frame variant="corners" class="text-ruriPrimary/60 hover:text-ruriPrimary transition-colors duration-300">
                    <span class="text-xs font-sans tracking-wide py-2">
                      Minimal frame wrapper with structural corner brackets. Clean, lightweight, and modern.
                    </span>
                  </Frame>
                </div>
              </div>
            </div>
          </section>

          {/* Advanced HUD Controls & Telemetry Section */}
          <section class="mt-16">
            <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
              Advanced HUD Controls & Telemetry
            </Text>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Telemetry metrics column */}
              <div class="md:col-span-2 space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                  <MetricCard label="Bandwidth" value="850" unit="Mb/s" trend="12%" trendType="up" progress={85} />
                  <MetricCard label="Thermal core" value="42.5" unit="C" trend="3%" trendType="down" progress={42.5} />
                </div>

                <Panel title="Live Server Throughput" contentClass="p-0 border-t border-ruriPrimary/10">
                  <div class="px-6 py-6 pb-2">
                    <Chart data={[15, 30, 20, 45, 35, 60, 40, 80, 50, 95]} type="line" height={120} />
                  </div>
                  <div class="px-6 pb-6 pt-2 flex gap-4">
                    <div class="flex-1">
                      <Chart data={[20, 60, 40, 80, 50]} type="bar" height={60} />
                    </div>
                    <div class="flex-1">
                      <Chart data={[80, 40, 60, 30, 90]} type="bar" height={60} />
                    </div>
                  </div>
                </Panel>

                {/* Interactive accessible tabs */}
                <Panel title="Core Hardware Schedulers">
                  <Tabs tabs={demoTabs} />
                </Panel>
              </div>

              {/* Accordions (FAQ) Column */}
              <div class="space-y-4">
                <Text as="h3" class="text-xs font-mono opacity-50 uppercase tracking-wider mb-2">
                  // Core Documentation FAQ
                </Text>
                <FAQ items={demoFAQ} />
              </div>
            </div>

            {/* Hex Integration Showcase */}
            <section class="mt-16">
              <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
                <span class="mr-2 text-ruriPrimary">⬢</span>Hex Integration Showcase
              </Text>
              
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Avatars & Spinners */}
                <Panel title="Identity & Processing" class="space-y-6">
                  <div class="flex flex-col gap-6">
                    <div>
                      <Text class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">Hex Avatars & Square Opt-in</Text>
                      <div class="flex items-center gap-4">
                        <Avatar size="lg" fallback="E" />
                        <Avatar size="md" fallback="A" />
                        <Avatar size="sm" fallback="U" />
                        <div class="w-px h-8 bg-ruriText/20 mx-2"></div>
                        <Avatar size="md" shape="square" fallback="SQ" />
                      </div>
                    </div>
                    
                    <Separator variant="hex" />
                    
                    <div>
                      <Text class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">Hex Spinners</Text>
                      <div class="flex items-center gap-6">
                        <Spinner size="lg" />
                        <Spinner size="md" />
                        <Spinner size="sm" />
                      </div>
                    </div>
                  </div>
                </Panel>
                
                {/* Checkboxes & Lists */}
                <Panel title="Selection & Arrays" class="space-y-6">
                  <div>
                    <Text class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">Hex Checkboxes</Text>
                    <div class="flex flex-col gap-4">
                      <Checkbox label="Enable Hexagonal Targeting" checked={true} />
                      <Checkbox label="Initialize Particle Array" />
                      <Checkbox label="Overclock System Memory (Disabled)" disabled={true} />
                    </div>
                  </div>
                  
                  <Separator variant="hex" label="Arrays" />
                  
                  <div>
                    <Text class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">Hex List Component</Text>
                    <List>
                      <ListItem>Quantum encryption keys synchronized.</ListItem>
                      <ListItem>Hexagonal shields at maximum capacity.</ListItem>
                      <ListItem>Telemetry stream stable.</ListItem>
                    </List>
                  </div>
                </Panel>
                
                {/* Progress & Separation */}
                <Panel title="Telemetry Metrics" class="space-y-6">
                  <div>
                    <Text class="text-xs font-mono opacity-50 uppercase tracking-wider mb-4">Hex Progress Cells</Text>
                    <div class="flex flex-col gap-4">
                      <Progress value={85} segments={15} variant="success" />
                      <Progress value={45} segments={15} variant="warning" />
                      <Progress value={12} segments={15} variant="danger" />
                    </div>
                  </div>
                </Panel>

              </div>
            </section>

            {/* Call to Action Panel */}
            <div class="mt-8">
              <CTA
                title="Synchronize Command Console" 
                description="Establish secure websocket uplink to primary node clusters and execute system diagnostics."
              >
                <Frame variant="chamfer" class="text-ruriPrimary h-[38px]" bgClass="bg-current/10" contentClass="py-0 px-6 flex items-center justify-center">
                  <span class="text-xs font-mono uppercase tracking-widest cursor-pointer select-none">
                    Initiate Link
                  </span>
                </Frame>
                <Frame variant="chamfer" class="text-ruriText/60 hover:text-ruriText h-[38px]" bgClass="bg-transparent shadow-none" contentClass="py-0 px-6 flex items-center justify-center">
                  <span class="text-xs font-mono uppercase tracking-widest cursor-pointer select-none">
                    Abstain
                  </span>
                </Frame>
              </CTA>
            </div>
          </section>
        </main>
      </body>
    </html>
  )
}

app.get('/', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderPage(false))
})

app.get('/diagrams', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderDiagramsPage(false))
})

app.get('/api/metrics', (c) => {
  const cpuVal = (10 + Math.random() * 15).toFixed(1)
  const progress = Math.round(Number(cpuVal) * 4)
  return c.html(
    <MetricCard
      id="live-cpu-metric"
      label="CPU load // LIVE" 
      value={cpuVal} 
      unit="%" 
      progress={progress} 
      hx-get="/api/metrics" 
      hx-trigger="every 4s" 
      hx-swap="outerHTML" 
    />
  )
})

app.post('/toggle-nav', (c) => {
  const isOpened = getCookie(c, 'nav-open') === 'true'
  setCookie(c, 'nav-open', isOpened ? 'false' : 'true')
  return c.html(renderPage(!isOpened))
})

export default app

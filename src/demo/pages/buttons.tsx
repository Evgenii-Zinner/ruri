import { Layout } from '../Layout'
import { Text, Button, Frame, CTA } from '../../index'

export function renderButtonsPage(isNavOpen: boolean) {
  return (
    <Layout isNavOpen={isNavOpen} title="Interactive Elements" description="Buttons, frames, and calls to action." pageTitle="Buttons - Ruri UI">
      <div class="space-y-16">
        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Standard Buttons
          </Text>
          <div class="flex flex-wrap gap-4">
            <Button>Initialize Systems</Button>
            <Button class="opacity-80">Sync Terminal</Button>
            <Button class="bg-ruriPrimary/20 text-ruriPrimary hover:bg-ruriPrimary/30">Auxiliary Action</Button>
            <Button class="bg-transparent border border-ruriPrimary/30 hover:bg-ruriPrimary/10">Ghost Button</Button>
          </div>
        </section>

        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Holographic Responsive Outlines (SVG Frames)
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

        {/* Call to Action Panel */}
        <section>
          <Text as="h2" class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80">
            Call to Action (CTA)
          </Text>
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
        </section>
      </div>
    </Layout>
  )
}

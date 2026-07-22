import { Layout } from "../Layout";
import {
  Text,
  Input,
  Textarea,
  Checkbox,
  Switch,
  Slider,
  Panel,
} from "../../index";

export function renderFormsPage(isNavOpen: boolean, currentPath: string = "") {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Form Controls"
      description="Input fields, toggles, and interactive form elements."
      pageTitle="Forms - Ruri UI"
    >
      <div class="space-y-16">
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Text Inputs
          </Text>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Panel title="Standard Inputs">
              <div class="space-y-4">
                <Input placeholder="Enter diagnostic query..." />
                <Input value="sys.admin" disabled />
                <Input type="password" placeholder="Passcode" />
              </div>
            </Panel>
            <Panel title="Textareas">
              <div class="space-y-4">
                <Textarea
                  placeholder="Enter multiline command sequence..."
                  rows={4}
                />
                <Textarea
                  value="[ERROR] Buffer overflow at 0x00A3..."
                  disabled
                  rows={2}
                />
              </div>
            </Panel>
          </div>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Selection Controls
          </Text>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Panel title="Checkboxes">
              <div class="space-y-4 flex flex-col">
                <Checkbox id="chk-sync" label="Sync Telemetry" checked />
                <Checkbox id="chk-log" label="Enable Debug Logging" />
                <Checkbox id="chk-fail" label="Trigger Failsafe" disabled />
              </div>
            </Panel>
            <Panel title="Switches">
              <div class="space-y-4 flex flex-col">
                <Switch id="sw-pwr" label="Main Power" checked />
                <Switch id="sw-aux" label="Auxiliary Power" />
                <Switch id="sw-cool" label="Coolant Pumps" disabled />
              </div>
            </Panel>
          </div>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Range Controls
          </Text>
          <Panel title="Sliders">
            <div class="space-y-8">
              <div>
                <Text class="text-xs opacity-70 mb-2">Thrust Output (75%)</Text>
                <Slider value={75} />
              </div>
              <div>
                <Text class="text-xs opacity-70 mb-2">
                  Cooling Factor (30%)
                </Text>
                <Slider value={30} />
              </div>
              <div>
                <Text class="text-xs opacity-70 mb-2">
                  Shield Harmonics (Disabled)
                </Text>
                <Slider value={50} disabled />
              </div>
            </div>
          </Panel>
        </section>
      </div>
    </Layout>
  );
}

import { Layout } from '../Layout'
import {
  Text,
  Input,
  Textarea,
  Checkbox,
  Switch,
  Slider,
  Panel,
  Stack,
  Grid,
  Section
} from '../../index'

export function renderFormsPage(isNavOpen: boolean, currentPath: string = '') {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Form Controls"
      description="Input fields, toggles, and interactive form elements."
      pageTitle="Forms - Ruri UI"
    >
      <Stack gap={16}>
        <Section title="Text Inputs">
          <Grid cols={{ sm: 1, md: 2 }} gap={8}>
            <Panel title="Standard Inputs">
              <Stack gap={4}>
                <Input placeholder="Enter diagnostic query..." />
                <Input value="sys.admin" disabled />
                <Input type="password" placeholder="Passcode" />
              </Stack>
            </Panel>
            <Panel title="Textareas">
              <Stack gap={4}>
                <Textarea placeholder="Enter multiline command sequence..." rows={4} />
                <Textarea value="[ERROR] Buffer overflow at 0x00A3..." disabled rows={2} />
              </Stack>
            </Panel>
          </Grid>
        </Section>

        <Section title="Selection Controls">
          <Grid cols={{ sm: 1, md: 2 }} gap={8}>
            <Panel title="Checkboxes">
              <Stack gap={4}>
                <Checkbox id="chk-sync" label="Sync Telemetry" checked />
                <Checkbox id="chk-log" label="Enable Debug Logging" />
                <Checkbox id="chk-fail" label="Trigger Failsafe" disabled />
              </Stack>
            </Panel>
            <Panel title="Switches">
              <Stack gap={4}>
                <Switch id="sw-pwr" label="Main Power" checked />
                <Switch id="sw-aux" label="Auxiliary Power" />
                <Switch id="sw-cool" label="Coolant Pumps" disabled />
              </Stack>
            </Panel>
          </Grid>
        </Section>

        <Section title="Range Controls">
          <Panel title="Sliders">
            <Stack gap={8}>
              <div>
                <Text class="text-xs opacity-70 mb-2">Thrust Output (75%)</Text>
                <Slider value={75} />
              </div>
              <div>
                <Text class="text-xs opacity-70 mb-2">Cooling Factor (30%)</Text>
                <Slider value={30} />
              </div>
              <div>
                <Text class="text-xs opacity-70 mb-2">Shield Harmonics (Disabled)</Text>
                <Slider value={50} disabled />
              </div>
            </Stack>
          </Panel>
        </Section>
      </Stack>
    </Layout>
  )
}

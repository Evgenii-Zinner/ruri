import { Layout } from '../Layout'
import { Alert, Badge, Progress, Panel, Stack, Section, SectionHeader, Cluster } from '../../index'

export function renderFeedbackPage(isNavOpen: boolean, currentPath: string = '') {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Feedback Systems"
      description="Alerts, badges, and progress indicators."
      pageTitle="Feedback - Ruri UI"
    >
      <Stack gap={16}>
        <Section title="Alerts">
          <Stack gap={4}>
            <Alert variant="info" title="Information">
              Telemetry link established successfully on port 8080.
            </Alert>
            <Alert variant="success" title="Success">
              System calibration complete. All nodes operating at 100% efficiency.
            </Alert>
            <Alert variant="warning" title="Warning">
              Thermal threshold approaching limits. Recommend initiating cooling sequence.
            </Alert>
            <Alert variant="danger" title="Critical Error">
              Main engine failure detected. Immediate shutdown required.
            </Alert>
          </Stack>
        </Section>

        <Section title="Badges">
          <Panel title="System Status Tags">
            <Stack gap={6}>
              <div>
                <SectionHeader title="Normal State" />
                <Cluster gap={4}>
                  <Badge variant="default">Default</Badge>
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="success">Online</Badge>
                  <Badge variant="warning">Standby</Badge>
                  <Badge variant="danger">Offline</Badge>
                </Cluster>
              </div>
              <div>
                <SectionHeader title="Glowing State" />
                <Cluster gap={4}>
                  <Badge variant="default" glow>
                    Default
                  </Badge>
                  <Badge variant="neutral" glow>
                    Neutral
                  </Badge>
                  <Badge variant="success" glow>
                    Online
                  </Badge>
                  <Badge variant="warning" glow>
                    Standby
                  </Badge>
                  <Badge variant="danger" glow>
                    Offline
                  </Badge>
                </Cluster>
              </div>
              <div>
                <SectionHeader title="Blinking / Alerting State" />
                <Cluster gap={4}>
                  <Badge variant="default" blink>
                    Default
                  </Badge>
                  <Badge variant="neutral" blink>
                    Neutral
                  </Badge>
                  <Badge variant="success" blink>
                    Online
                  </Badge>
                  <Badge variant="warning" blink>
                    Standby
                  </Badge>
                  <Badge variant="danger" blink>
                    Offline
                  </Badge>
                </Cluster>
              </div>
            </Stack>
          </Panel>
        </Section>

        <Section title="Progress Indicators">
          <Panel title="Process Completion">
            <Stack gap={8}>
              <div>
                <div class="flex justify-between text-xs mb-2 opacity-70">
                  <span>Data Compilation</span>
                  <span>45%</span>
                </div>
                <Progress value={45} />
              </div>
              <div>
                <div class="flex justify-between text-xs mb-2 opacity-70">
                  <span>Shield Regeneration</span>
                  <span>82%</span>
                </div>
                <Progress value={82} class="h-2" barClass="bg-emerald-500" />
              </div>
              <div>
                <div class="flex justify-between text-xs mb-2 opacity-70">
                  <span>Hyperdrive Spooling</span>
                  <span>99%</span>
                </div>
                <Progress value={99} class="h-4" barClass="bg-amber-500" />
              </div>
            </Stack>
          </Panel>
        </Section>
      </Stack>
    </Layout>
  )
}

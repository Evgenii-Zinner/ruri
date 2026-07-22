import { Layout } from "../Layout";
import { Text, Alert, Badge, Progress, Panel } from "../../index";

export function renderFeedbackPage(
  isNavOpen: boolean,
  currentPath: string = "",
) {
  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Feedback Systems"
      description="Alerts, badges, and progress indicators."
      pageTitle="Feedback - Ruri UI"
    >
      <div class="space-y-16">
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Alerts
          </Text>
          <div class="space-y-4">
            <Alert variant="info" title="Information">
              Telemetry link established successfully on port 8080.
            </Alert>
            <Alert variant="success" title="Success">
              System calibration complete. All nodes operating at 100%
              efficiency.
            </Alert>
            <Alert variant="warning" title="Warning">
              Thermal threshold approaching limits. Recommend initiating cooling
              sequence.
            </Alert>
            <Alert variant="danger" title="Critical Error">
              Main engine failure detected. Immediate shutdown required.
            </Alert>
          </div>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Badges
          </Text>
          <Panel title="System Status Tags">
            <div class="space-y-6">
              <div>
                <Text class="text-xs opacity-60 mb-3 font-mono">
                  Normal State
                </Text>
                <div class="flex flex-wrap gap-4">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="success">Online</Badge>
                  <Badge variant="warning">Standby</Badge>
                  <Badge variant="danger">Offline</Badge>
                </div>
              </div>
              <div>
                <Text class="text-xs opacity-60 mb-3 font-mono">
                  Glowing State
                </Text>
                <div class="flex flex-wrap gap-4">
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
                </div>
              </div>
              <div>
                <Text class="text-xs opacity-60 mb-3 font-mono">
                  Blinking / Alerting State
                </Text>
                <div class="flex flex-wrap gap-4">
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
                </div>
              </div>
            </div>
          </Panel>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Progress Indicators
          </Text>
          <Panel title="Process Completion">
            <div class="space-y-8">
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
            </div>
          </Panel>
        </section>
      </div>
    </Layout>
  );
}

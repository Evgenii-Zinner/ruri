import { Layout } from "../Layout";
import {
  Text,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
  Separator,
  Panel,
  Badge,
} from "../../index";

export function renderDataPage(isNavOpen: boolean, currentPath: string = "") {
  const tableHeaders = ["Node ID", "Status", "Uptime", "Load", "Region"];

  const nodes = [
    {
      id: "N-001",
      status: "online",
      glow: true,
      uptime: "45d 12h",
      load: "14%",
      region: "us-east-1",
      loadColor: "text-emerald-400",
    },
    {
      id: "N-002",
      status: "online",
      glow: false,
      uptime: "45d 12h",
      load: "22%",
      region: "us-west-2",
      loadColor: "text-emerald-400",
    },
    {
      id: "N-003",
      status: "standby",
      blink: true,
      uptime: "2d 4h",
      load: "2%",
      region: "eu-central-1",
      loadColor: "text-amber-400",
    },
    {
      id: "N-004",
      status: "offline",
      blink: true,
      uptime: "0d 0h",
      load: "0%",
      region: "ap-northeast-1",
      loadColor: "text-rose-400",
    },
    {
      id: "N-005",
      status: "online",
      glow: false,
      uptime: "12d 8h",
      load: "88%",
      region: "sa-east-1",
      loadColor: "text-rose-400",
    },
    {
      id: "N-006",
      status: "online",
      glow: false,
      uptime: "90d 1h",
      load: "41%",
      region: "us-east-2",
      loadColor: "text-emerald-400",
    },
    {
      id: "N-007",
      status: "online",
      glow: true,
      uptime: "15d 6h",
      load: "63%",
      region: "eu-west-1",
      loadColor: "text-amber-400",
    },
    {
      id: "N-008",
      status: "standby",
      blink: false,
      uptime: "4d 18h",
      load: "5%",
      region: "ap-southeast-1",
      loadColor: "text-emerald-400",
    },
    {
      id: "N-009",
      status: "offline",
      blink: true,
      uptime: "0d 0h",
      load: "0%",
      region: "me-south-1",
      loadColor: "text-rose-400",
    },
    {
      id: "N-010",
      status: "online",
      glow: false,
      uptime: "33d 19h",
      load: "30%",
      region: "af-south-1",
      loadColor: "text-emerald-400",
    },
  ];

  return (
    <Layout
      isNavOpen={isNavOpen}
      currentPath={currentPath}
      title="Data Display"
      description="Tables, lists, and layout separators."
      pageTitle="Data - Ruri UI"
    >
      <div class="space-y-16">
        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Data Tables (Striped, Vertical Grid Lines & Sticky Header)
          </Text>
          <Panel title="System Nodes Matrix" contentClass="p-0">
            <Table gridLines striped stickyHeader>
              <TableHead>
                <TableRow>
                  {tableHeaders.map((h) => (
                    <TableHeader key={h}>{h}</TableHeader>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {nodes.map((node) => (
                  <TableRow key={node.id}>
                    <TableCell class="font-bold text-ruriPrimary">
                      {node.id}
                    </TableCell>
                    <TableCell>
                      {node.status === "online" && (
                        <Badge variant="success" glow={node.glow}>
                          Online
                        </Badge>
                      )}
                      {node.status === "standby" && (
                        <Badge variant="warning" blink={node.blink}>
                          Standby
                        </Badge>
                      )}
                      {node.status === "offline" && (
                        <Badge variant="danger" blink={node.blink}>
                          Offline
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>{node.uptime}</TableCell>
                    <TableCell class={node.loadColor}>{node.load}</TableCell>
                    <TableCell class="opacity-60">{node.region}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Panel>
        </section>

        <section>
          <Text
            as="h2"
            class="text-xs font-light font-sans mb-6 uppercase tracking-widest text-ruriPrimary/80"
          >
            Separators & Dividers
          </Text>
          <Panel title="Content Divisions">
            <div class="space-y-6">
              <div>
                <Text class="text-xs opacity-60 mb-2 font-mono">
                  Standard 1px Line Separator
                </Text>
                <Text>
                  Section Alpha: Primary configurations and user settings.
                </Text>
                <Separator />
                <Text>
                  Section Beta: Advanced hardware toggles and telemetry streams.
                </Text>
              </div>

              <div>
                <Text class="text-xs opacity-60 mb-2 font-mono">
                  Labelled 1px Line Separator
                </Text>
                <Text>
                  Section Beta: Advanced hardware toggles and telemetry streams.
                </Text>
                <Separator label="SYS.CFG" />
                <Text>
                  Section Gamma: Experimental features. Use with caution.
                </Text>
              </div>

              <div>
                <Text class="text-xs opacity-60 mb-3 font-mono">
                  Inline Vertical 1px Separators
                </Text>
                <div class="flex items-center gap-3 h-8 bg-ruriPrimary/5 px-4 border border-ruriPrimary/20">
                  <Text class="text-xs font-mono">Inline Item A</Text>
                  <Separator orientation="vertical" />
                  <Text class="text-xs font-mono">Inline Item B</Text>
                  <Separator orientation="vertical" />
                  <Text class="text-xs font-mono">Inline Item C</Text>
                </div>
              </div>
            </div>
          </Panel>
        </section>
      </div>
    </Layout>
  );
}

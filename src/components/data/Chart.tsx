import type { JSX } from "hono/jsx";

export interface ChartProps extends JSX.HTMLAttributes {
  data: number[] | number[][];
  type?: "line" | "bar";
  class?: string;
  height?: number;
  colors?: string[];
  fillOpacities?: number[];
  id?: string;
  showAxes?: boolean;
  showGrid?: boolean;
  dualAxis?: boolean;
  liveMode?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  syncGroup?: string;
  seriesLabels?: string[];
}

export function Chart({
  data,
  type = "line",
  class: className = "",
  height = 120,
  colors,
  fillOpacities,
  id,
  showAxes = false,
  showGrid = false,
  dualAxis = false,
  liveMode = false,
  showLegend = false,
  showTooltip = true,
  syncGroup,
  seriesLabels,
  ...props
}: ChartProps) {
  // Generate a reasonably unique ID for uPlot to bind to
  const internalId = id || `uplot-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div
      class={`relative w-full ${className}`.trim()}
      style={{ height: `${height}px` }}
      {...props}
    >
      <div
        id={internalId}
        class="ruri-uplot-chart w-full h-full"
        data-chart-type={type}
        data-chart-data={JSON.stringify(data)}
        data-chart-colors={colors ? JSON.stringify(colors) : undefined}
        data-chart-fill-opacities={
          fillOpacities ? JSON.stringify(fillOpacities) : undefined
        }
        data-show-axes={showAxes ? "true" : undefined}
        data-show-grid={showGrid ? "true" : undefined}
        data-dual-axis={dualAxis ? "true" : undefined}
        data-live-mode={liveMode ? "true" : undefined}
        data-show-legend={showLegend ? "true" : undefined}
        data-show-tooltip={showTooltip ? "true" : "false"}
        data-sync-group={syncGroup}
        data-series-labels={
          seriesLabels ? JSON.stringify(seriesLabels) : undefined
        }
      ></div>
    </div>
  );
}

import type { Child, JSX } from "hono/jsx";
import { Panel } from "../layout/Panel";
import { Progress } from "../feedback/Progress";

export interface MetricCardProps extends JSX.HTMLAttributes {
  label: Child;
  value: Child;
  unit?: string;
  trend?: string;
  trendType?: "up" | "down" | "neutral";
  progress?: number; // 0 to 100
  class?: string;
}

export function MetricCard({
  label,
  value,
  unit = "",
  trend,
  trendType = "neutral",
  progress,
  class: className = "",
  ...props
}: MetricCardProps) {
  const isUp = trendType === "up";
  const isDown = trendType === "down";

  const trendColor = isUp
    ? "text-emerald-500"
    : isDown
      ? "text-rose-500"
      : "opacity-50";

  return (
    <Panel class={`ruri-metric-card ${className}`.trim()} {...props}>
      <div class="flex flex-col gap-2">
        {/* Header Label & Trend Status */}
        <div class="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest opacity-60">
          <span>{label}</span>
          {trend && (
            <span class={`flex items-center gap-1 font-semibold ${trendColor}`}>
              {isUp && "▲"}
              {isDown && "▼"}
              {trend}
            </span>
          )}
        </div>

        {/* Massive numeric value */}
        <div class="flex items-baseline gap-1 mt-1">
          <span class="text-3xl font-mono font-light tracking-wide text-ruriText">
            {value}
          </span>
          {unit && (
            <span class="text-xs font-mono opacity-50 uppercase tracking-widest ml-1">
              {unit}
            </span>
          )}
        </div>

        {/* Hardware-like Hex Segmented Progress Bar */}
        {progress !== undefined && (
          <Progress
            value={progress}
            segments={20}
            class={`mt-3 h-2 ${trendColor}`}
          />
        )}
      </div>
    </Panel>
  );
}

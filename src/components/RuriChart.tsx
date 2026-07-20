export interface RuriChartProps {
  data: number[] | number[][]
  type?: 'line' | 'bar'
  class?: string
  height?: number
  colors?: string[]
  fillOpacities?: number[]
  id?: string
  [key: string]: any
}

export function RuriChart({ data, type = 'line', class: className = '', height = 120, colors, fillOpacities, id, ...props }: RuriChartProps) {
  // Generate a reasonably unique ID for uPlot to bind to
  const internalId = id || `uplot-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div class={`relative w-full ${className}`.trim()} style={{ height: `${height}px` }} {...props}>
      <div 
        id={internalId}
        class="ruri-uplot-chart w-full h-full"
        data-chart-type={type} 
        data-chart-data={JSON.stringify(data)}
        data-chart-colors={colors ? JSON.stringify(colors) : undefined}
        data-chart-fill-opacities={fillOpacities ? JSON.stringify(fillOpacities) : undefined}
      ></div>
    </div>
  )
}

export interface RuriChartProps {
  data: number[]
  type?: 'line' | 'bar'
  class?: string
  height?: number
  [key: string]: any
}

export function RuriChart({ data, type = 'line', class: className = '', height = 120, ...props }: RuriChartProps) {
  // Generate a reasonably unique ID for JSXGraph to bind to
  const id = `jxg-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div class={`relative w-full ${className}`.trim()} style={{ height: `${height}px` }} {...props}>
      <div 
        id={id} 
        class="ruri-jxg-chart jxgbox w-full h-full" 
        data-chart-type={type} 
        data-chart-data={JSON.stringify(data)}
      ></div>
    </div>
  )
}

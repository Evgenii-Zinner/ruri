import { Text } from '../core/Text'
import { Stack } from '../layout/Stack'

export interface TerminalLogLine {
  text: string
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
}

export interface TerminalLogProps {
  lines: TerminalLogLine[]
  class?: string
  [key: string]: any
}

export function TerminalLog({ lines, class: className = '', ...props }: TerminalLogProps) {
  return (
    <Stack 
      gap={1} 
      class={`p-4 bg-ruriVoid/50 border border-ruriPrimary/15 rounded overflow-x-auto ${className}`.trim()}
      {...props}
    >
      {lines.map((line, i) => (
        <Text 
          key={i} 
          font="mono" 
          size="xs" 
          variant={line.variant || 'default'}
        >
          {line.text}
        </Text>
      ))}
    </Stack>
  )
}

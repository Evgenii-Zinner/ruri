import type { Child } from 'hono/jsx'
import { Panel } from '../layout/Panel'


export interface CTAProps {
  title: Child
  description?: Child
  children?: Child // Actions/buttons
  class?: string
  [key: string]: any
}

export function CTA({ title, description, children, class: className = '', ...props }: CTAProps) {
  return (
    <Panel class={`ruri-cta py-8 px-6 ${className}`.trim()} {...props}>
      <div class="max-w-2xl mx-auto flex flex-col items-center text-center gap-4 py-2">
        {/* CTA Title */}
        <h3 class="text-lg md:text-xl font-light uppercase tracking-widest text-ruriText font-sans">
          {title}
        </h3>

        {/* CTA Description */}
        {description && (
          <p class="text-xs md:text-sm opacity-65 leading-relaxed font-sans tracking-wide max-w-lg">
            {description}
          </p>
        )}

        {/* CTA Action Buttons */}
        {children && (
          <div class="flex flex-wrap gap-4 mt-3 justify-center">
            {children}
          </div>
        )}
      </div>
    </Panel>
  )
}

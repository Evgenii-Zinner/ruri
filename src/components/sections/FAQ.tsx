import type { Child } from 'hono/jsx'
import { Panel } from '../layout/Panel'

export interface FAQItem {
  question: string
  answer: Child
}

export interface FAQProps {
  items: FAQItem[]
  class?: string
  [key: string]: any
}

export function FAQ({ items, class: className = '', ...props }: FAQProps) {
  return (
    <div class={`ruri-faq flex flex-col w-full gap-4 ${className}`.trim()} {...props}>
      {items.map((item, idx) => (
        <Panel key={idx} class="ruri-faq-panel">
          <details class="group/faq w-full">
            {/* FAQ Summary Header */}
            <summary class="ruri-faq-summary flex justify-between items-center cursor-pointer list-none select-none font-sans text-[13px] font-light tracking-wide py-1 text-ruriText focus:outline-none">
              <span>{item.question}</span>
              {/* Custom cybernetic chevron */}
              <span class="ruri-faq-chevron opacity-40 group-open/faq:rotate-[30deg] transition-transform duration-300 select-none flex items-center justify-center">
                <svg
                  width="10"
                  height="8.66"
                  viewBox="0 0 1000 866"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="120"
                >
                  <use href="#ruri-hex-symbol" />
                </svg>
              </span>
            </summary>

            {/* FAQ Expanded Content */}
            <div class="ruri-faq-content mt-4 pt-4 border-t border-ruriText/10 text-xs opacity-70 leading-relaxed font-sans tracking-wide">
              {item.answer}
            </div>
          </details>
        </Panel>
      ))}
    </div>
  )
}

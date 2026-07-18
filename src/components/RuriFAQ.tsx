import type { Child } from 'hono/jsx'
import { RuriPanel } from './RuriPanel'

export interface FAQItem {
  question: string
  answer: Child
}

export interface RuriFAQProps {
  items: FAQItem[]
  class?: string
  [key: string]: any
}

export function RuriFAQ({ items, class: className = '', ...props }: RuriFAQProps) {
  return (
    <div class={`ruri-faq flex flex-col w-full gap-4 ${className}`.trim()} {...props}>
      {items.map((item, idx) => (
        <RuriPanel key={idx} class="ruri-faq-panel">
          <details class="group/faq w-full">
            {/* FAQ Summary Header */}
            <summary class="ruri-faq-summary flex justify-between items-center cursor-pointer list-none select-none font-sans text-[13px] font-light tracking-wide py-1 text-ruriText focus:outline-none">
              <span>{item.question}</span>
              {/* Custom cybernetic chevron */}
              <span class="ruri-faq-chevron font-mono text-[9px] opacity-40 group-open/faq:rotate-90 transition-transform duration-300 select-none">
                ▶
              </span>
            </summary>
            
            {/* FAQ Expanded Content */}
            <div class="ruri-faq-content mt-4 pt-4 border-t border-ruriText/10 text-xs opacity-70 leading-relaxed font-sans tracking-wide">
              {item.answer}
            </div>
          </details>
        </RuriPanel>
      ))}
    </div>
  )
}

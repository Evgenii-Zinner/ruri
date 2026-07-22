import type { Child } from "hono/jsx";

export interface TabItem {
  id: string;
  label: string;
  content: Child;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTabId?: string;
  class?: string;
  [key: string]: any;
}

export function Tabs({
  tabs,
  activeTabId,
  class: className = "",
  ...props
}: TabsProps) {
  const defaultActive = activeTabId || (tabs.length > 0 ? tabs[0].id : "");

  return (
    <div
      class={`ruri-tabs-container flex flex-col w-full ${className}`.trim()}
      {...props}
    >
      {/* Tab Header Row */}
      <div class="ruri-tabs-header relative mb-6">
        {/* Baseline under all tabs */}
        <div
          class="absolute bottom-0 left-0 right-0 h-[1px] bg-ruriPrimary/20"
          aria-hidden="true"
        />

        <div
          role="tablist"
          aria-label="Console Navigation"
          class="relative flex gap-[2px] overflow-x-auto scrollbar-none focus:outline-none"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === defaultActive;
            return (
              <button
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive ? "true" : "false"}
                aria-controls={`panel-${tab.id}`}
                tabindex={isActive ? 0 : -1}
                class={`ruri-tab-btn px-6 py-[7px] text-[10px] font-mono uppercase tracking-[0.2em] select-none focus:outline-none cursor-pointer transition-all duration-200 ${
                  isActive ? "ruri-tab-active" : "ruri-tab-inactive"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panel Content Blocks */}
      {tabs.map((tab) => {
        const isActive = tab.id === defaultActive;
        return (
          <div
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            class={`ruri-tabpanel focus:outline-none w-full ${isActive ? "" : "hidden"}`}
            tabindex={0}
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}

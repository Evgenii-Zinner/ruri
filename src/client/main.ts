import 'virtual:uno.css'
import './ruri.css'
import '../../node_modules/jsxgraph/distrib/jsxgraph.css'
import JXG from 'jsxgraph'

function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.onclick = () => {
      const html = document.documentElement;
      const currentTheme = html.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    };
  }
}

function initTabs() {
  document.addEventListener('click', (e) => {
    const tab = (e.target as HTMLElement).closest('[role="tab"]');
    if (!tab) return;

    const tabList = tab.closest('[role="tablist"]');
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const parent = tabList.parentElement;
    if (!parent) return;

    // Update active tab header attributes + visual state
    tabs.forEach((t) => {
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
      t.classList.remove('ruri-tab-active');
      t.classList.add('ruri-tab-inactive');
    });
    tab.setAttribute('aria-selected', 'true');
    tab.setAttribute('tabindex', '0');
    tab.classList.remove('ruri-tab-inactive');
    tab.classList.add('ruri-tab-active');

    // Update active tab panel visibility
    // Walk up to the tabs container (parent of tablist header wrapper)
    const tabsContainer = tabList.closest('.ruri-tabs-container');
    if (!tabsContainer) return;
    
    const panels = Array.from(tabsContainer.querySelectorAll('[role="tabpanel"]'));
    panels.forEach((p) => p.classList.add('hidden'));

    const controls = tab.getAttribute('aria-controls');
    if (controls) {
      const activePanel = tabsContainer.querySelector(`#${controls}`);
      if (activePanel) {
        activePanel.classList.remove('hidden');
      }
    }
  });

  // Keyboard navigation (arrows to move focus, roving tabindex)
  document.addEventListener('keydown', (e) => {
    const tab = (e.target as HTMLElement).closest('[role="tab"]');
    if (!tab) return;

    const tabList = tab.closest('[role="tablist"]');
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]')) as HTMLElement[];
    const index = tabs.indexOf(tab as HTMLElement);
    if (index === -1) return;

    let nextIndex = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % tabs.length;
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
      e.preventDefault();
    } else if (e.key === 'Home') {
      nextIndex = 0;
      e.preventDefault();
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1;
      e.preventDefault();
    }

    if (nextIndex !== index) {
      tabs[nextIndex].focus();
      tabs[nextIndex].click(); // Activate tab on focus
    }
  });
}

function initMotionToggle() {
  const motionToggle = document.getElementById('motion-toggle');
  
  // Set initial state from localStorage or system preference
  const savedMotion = localStorage.getItem('reduced-motion');
  const systemPrefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (savedMotion === 'true' || (savedMotion === null && systemPrefersReduce)) {
    document.documentElement.setAttribute('data-reduced-motion', 'true');
  }

  if (motionToggle) {
    motionToggle.onclick = () => {
      const isReduced = document.documentElement.getAttribute('data-reduced-motion') === 'true';
      if (isReduced) {
        document.documentElement.removeAttribute('data-reduced-motion');
        localStorage.setItem('reduced-motion', 'false');
      } else {
        document.documentElement.setAttribute('data-reduced-motion', 'true');
        localStorage.setItem('reduced-motion', 'true');
      }
    };
  }
}

function initBentoTracking() {
  // Throttled mouse-tracking for high-performance hover gradients
  const items = document.querySelectorAll('.ruri-bento-item');
  
  items.forEach((item) => {
    let ticking = false;
    const el = item as HTMLElement;

    el.addEventListener('mousemove', (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          el.style.setProperty('--mouse-x', `${x}px`);
          el.style.setProperty('--mouse-y', `${y}px`);
          
          ticking = false;
        });
        ticking = true;
      }
    });
  });
}

function initCharts() {
  const chartEls = document.querySelectorAll('.ruri-jxg-chart');

  // Read the primary color from CSS variables for use in JSXGraph
  const rootStyles = getComputedStyle(document.documentElement);
  const primaryRgb = rootStyles.getPropertyValue('--ruri-primary-rgb').trim();
  const strokeColor = `rgb(${primaryRgb})`;
  const fillColor = `rgba(${primaryRgb}, 0.25)`;

  chartEls.forEach((el) => {
    const container = el as HTMLElement;
    const type = container.dataset.chartType as 'line' | 'bar';
    const data: number[] = JSON.parse(container.dataset.chartData || '[]');
    if (!Array.isArray(data) || data.length === 0) return;

    const maxVal = Math.max(...data);
    const minVal = Math.min(...data, 0);
    const padding = (maxVal - minVal) * 0.15 || 1;

    // boundingbox: [xmin, ymax, xmax, ymin]
    const board = JXG.JSXGraph.initBoard(container.id, {
      boundingbox: [-0.5, maxVal + padding, data.length - 0.5, minVal - padding],
      axis: false,
      keepaspectratio: false,
      showNavigation: false,
      showCopyright: false,
      showZoom: false,
      showFullscreen: false,
      grid: false,
      pan: { enabled: false },
      zoom: { enabled: false },
    } as any);

    // Force transparent background via JS
    board.renderer.container.style.backgroundColor = 'transparent';

    if (type === 'line') {
      // Use JSXGraph chart element for line chart
      board.create('chart', [data], {
        chartStyle: 'line',
        strokeColor: strokeColor,
        strokeWidth: 2,
        highlight: false,
        fixed: true,
      } as any);

      // Add filled area underneath
      const xCoords = data.map((_: number, i: number) => i);
      board.create('curve', [
        [...xCoords, data.length - 1, 0],
        [...data, 0, 0],
      ], {
        strokeWidth: 0,
        fillColor: fillColor,
        fillOpacity: 1,
        highlight: false,
        fixed: true,
      } as any);

    } else if (type === 'bar') {
      // Use JSXGraph chart element for bar chart
      board.create('chart', [data], {
        chartStyle: 'bar',
        width: 0.6,
        fillColor: fillColor,
        fillOpacity: 1,
        strokeColor: strokeColor,
        highlight: false,
        fixed: true,
      } as any);
    }
  });
}

initThemeToggle();
initTabs();
initMotionToggle();
initBentoTracking();
initCharts();

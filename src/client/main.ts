import 'virtual:uno.css'
import './ruri.css'
import 'uplot/dist/uPlot.min.css'
import uPlot from 'uplot'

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
  const chartEls = document.querySelectorAll('.ruri-uplot-chart');

  // Read the primary color from CSS variables for use in uPlot
  const rootStyles = getComputedStyle(document.documentElement);
  const primaryRgb = rootStyles.getPropertyValue('--ruri-primary-rgb').trim();
  const strokeColor = `rgb(${primaryRgb})`;
  const fillColor = `rgba(${primaryRgb}, 0.25)`;

  chartEls.forEach((el) => {
    const container = el as HTMLElement;
    const type = container.dataset.chartType as 'line' | 'bar';
    const rawData: number[] = JSON.parse(container.dataset.chartData || '[]');
    if (!Array.isArray(rawData) || rawData.length === 0) return;

    // uPlot expects data as [xValues, yValues]
    const xValues = rawData.map((_, i) => i);
    const data: uPlot.AlignedData = [xValues, rawData];

    const opts: uPlot.Options = {
      width: container.clientWidth || 300,
      height: container.clientHeight || 120,
      axes: [
        { show: false }, // Hide x axis
        { show: false }  // Hide y axis
      ],
      legend: { show: false },
      cursor: { show: false },
      series: [
        {},
        {
          stroke: strokeColor,
          fill: type === 'line' ? fillColor : undefined,
          width: 2,
          paths: type === 'bar' ? uPlot.paths.bars!() : uPlot.paths.spline!(),
        }
      ],
      padding: [0, 0, 0, 0], // Remove extra padding
    };

    // For bar charts, configure fill and path specifically
    if (type === 'bar') {
       opts.series[1].fill = fillColor;
    }

    new uPlot(opts, data, container);
  });
}

function initDialogs() {
  const getFocusableElements = (element: HTMLElement) => {
    return Array.from(element.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )) as HTMLElement[];
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openDialog = document.querySelector('.ruri-dialog-backdrop:not(.hidden)');
      if (openDialog) {
        openDialog.classList.add('hidden');
        openDialog.classList.remove('flex');
      }
    }
  });

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.matches('[data-dialog-close]')) {
      const dialog = target.closest('.ruri-dialog-backdrop');
      if (dialog) {
        dialog.classList.add('hidden');
        dialog.classList.remove('flex');
      }
    }
  });

  // Focus trap on open
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
        const target = mutation.target as HTMLElement;
        if (target.classList.contains('ruri-dialog-backdrop') && target.classList.contains('flex')) {
          const focusable = getFocusableElements(target);
          if (focusable.length > 0) {
            focusable[0].focus();
          }
        }
      }
    });
  });

  document.querySelectorAll('.ruri-dialog-backdrop').forEach((dialog) => {
    observer.observe(dialog, { attributes: true });
  });
}

function initTooltips() {
  const tooltips = document.querySelectorAll('[data-ruri-tooltip]');

  tooltips.forEach((wrapper) => {
    const trigger = wrapper.querySelector('.ruri-tooltip-trigger');
    const content = wrapper.querySelector('.ruri-tooltip-content') as HTMLElement;
    if (!trigger || !content) return;

    let timeout: ReturnType<typeof setTimeout>;
    const delay = parseInt(wrapper.getAttribute('data-tooltip-delay') || '200', 10);

    const show = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        content.classList.remove('hidden');
        content.classList.add('show');

        let pos = wrapper.getAttribute('data-tooltip-position') || 'top';

        content.style.left = '';
        content.style.top = '';
        content.style.right = '';
        content.style.bottom = '';
        content.style.transform = '';

        const wrapperRect = wrapper.getBoundingClientRect();
        const contentRect = content.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Collision detection
        if (pos === 'top' && wrapperRect.top - contentRect.height - 8 < 0) {
          pos = 'bottom';
        }
        if (pos === 'bottom' && wrapperRect.bottom + contentRect.height + 8 > viewportHeight) {
          pos = 'top';
        }
        if (pos === 'left' && wrapperRect.left - contentRect.width - 8 < 0) {
          pos = 'right';
        }
        if (pos === 'right' && wrapperRect.right + contentRect.width + 8 > viewportWidth) {
          pos = 'left';
        }

        content.setAttribute('data-pos', pos);

        if (pos === 'top') {
          content.style.bottom = '100%';
          content.style.left = '50%';
          content.style.transform = 'translate(-50%, -8px)';
        } else if (pos === 'bottom') {
          content.style.top = '100%';
          content.style.left = '50%';
          content.style.transform = 'translate(-50%, 8px)';
        } else if (pos === 'left') {
          content.style.right = '100%';
          content.style.top = '50%';
          content.style.transform = 'translate(-8px, -50%)';
        } else if (pos === 'right') {
          content.style.left = '100%';
          content.style.top = '50%';
          content.style.transform = 'translate(8px, -50%)';
        }
      }, delay);
    };

    const hide = () => {
      clearTimeout(timeout);
      content.classList.add('hidden');
      content.classList.remove('show');
    };

    trigger.addEventListener('mouseenter', show);
    trigger.addEventListener('mouseleave', hide);
    trigger.addEventListener('focus', show);
    trigger.addEventListener('blur', hide);
  });
}
initThemeToggle();
initTabs();
initMotionToggle();
initBentoTracking();
initCharts();
initDialogs();
initTooltips();

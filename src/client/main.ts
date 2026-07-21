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

      // Trigger uPlot chart redraw safely
      if (window.ruriCharts) {
        Object.keys(window.ruriCharts).forEach((id) => {
          const chart = window.ruriCharts[id];
          if (chart && chart.root && document.body.contains(chart.root)) {
            try {
              chart.redraw();
            } catch (_) {}
          }
        });
      }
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

// Expose global chart instances mapping
declare global {
  interface Window {
    ruriCharts: Record<string, uPlot>;
  }
}
window.ruriCharts = window.ruriCharts || {};
(window as any).uPlot = uPlot; // Expose uPlot globally for inline scripts

function initCharts() {
  const chartEls = document.querySelectorAll('.ruri-uplot-chart');

  // Read the primary color from CSS variables for use in uPlot
  const rootStyles = getComputedStyle(document.documentElement);
  const primaryRgb = rootStyles.getPropertyValue('--ruri-primary-rgb').trim();
  const defaultStrokeColor = `rgb(${primaryRgb})`;
  const gridColor = `rgba(${primaryRgb}, 0.1)`;
  const textColor = `rgba(${primaryRgb}, 0.6)`;

  chartEls.forEach((el) => {
    const container = el as HTMLElement;
    if (container.querySelector('.uplot')) return;
    const type = container.dataset.chartType as 'line' | 'bar';
    const showAxes = container.dataset.showAxes === 'true';
    const showGrid = container.dataset.showGrid === 'true';
    const dualAxis = container.dataset.dualAxis === 'true';
    const liveMode = container.dataset.liveMode === 'true';
    const showLegend = container.dataset.showLegend === 'true';
    const showTooltip = container.dataset.showTooltip !== 'false';
    const syncGroup = container.dataset.syncGroup;

    let seriesLabels: string[] = [];
    if (container.dataset.seriesLabels) {
      seriesLabels = JSON.parse(container.dataset.seriesLabels);
    }

    const rawData: any[] = JSON.parse(container.dataset.chartData || '[]');
    if (!Array.isArray(rawData) || rawData.length === 0) return;

    let colors: string[] = [];
    if (container.dataset.chartColors) {
      colors = JSON.parse(container.dataset.chartColors);
    }
    let fillOpacities: number[] = [];
    if (container.dataset.chartFillOpacities) {
      fillOpacities = JSON.parse(container.dataset.chartFillOpacities);
    }

    const isMultiSeries = Array.isArray(rawData[0]);
    let uPlotData: uPlot.AlignedData;

    if (isMultiSeries) {
      // If live mode, we assume X is time, otherwise standard indices
      const xValues = rawData[0].map((_: any, i: number) => liveMode ? Date.now() - (rawData[0].length - i) * 1000 : i);
      uPlotData = [xValues, ...rawData] as uPlot.AlignedData;
    } else {
      const xValues = rawData.map((_, i) => liveMode ? Date.now() - (rawData.length - i) * 1000 : i);
      uPlotData = [xValues, rawData as number[]] as uPlot.AlignedData;
    }

    const series: uPlot.Series[] = [{
      // X axis configuration (Time or Index)
      label: liveMode ? 'Time' : 'Index',
      value: (_u, v) => v == null ? "-" : (liveMode ? new Date(v).toLocaleTimeString() : v.toFixed(0))
    }];
    
    const dataSeriesCount = isMultiSeries ? rawData.length : 1;

    for (let i = 0; i < dataSeriesCount; i++) {
      let strokeColor = defaultStrokeColor;
      if (colors && colors[i]) {
        strokeColor = colors[i];
      } else if (i > 0 && isMultiSeries) {
         const hue = (i * 137.508) % 360;
         strokeColor = `hsl(${hue}, 70%, 50%)`;
      }

      let fillColor: string | undefined = undefined;
      let opacity = 0.25;
      if (fillOpacities && fillOpacities[i] !== undefined) {
        opacity = fillOpacities[i];
      }

      if (opacity > 0) {
        if (strokeColor.startsWith('rgb(')) {
           const rgbValues = strokeColor.substring(4, strokeColor.length-1);
           fillColor = `rgba(${rgbValues}, ${opacity})`;
        } else if (strokeColor.startsWith('hsl(')) {
           const hslValues = strokeColor.substring(4, strokeColor.length-1);
           fillColor = `hsla(${hslValues}, ${opacity})`;
        } else if (strokeColor === defaultStrokeColor) {
           fillColor = `rgba(${primaryRgb}, ${opacity})`;
        } else {
           fillColor = strokeColor;
        }
      }

      const isSecondary = dualAxis && i === 1;
      const sLabel = (seriesLabels && seriesLabels[i]) ? seriesLabels[i] : `Series ${i + 1}`;

      series.push({
        label: sLabel,
        scale: isSecondary ? 'y2' : 'y',
        stroke: strokeColor,
        fill: fillColor,
        width: 2,
        paths: type === 'bar' ? uPlot.paths.bars!() : uPlot.paths.spline!(),
        points: {
          show: (u, seriesIdx, idx0, idx1) => {
            // Draw custom hex points
            const { ctx } = u;
            const series = u.series[seriesIdx];
            const xData = u.data[0];
            const yData = u.data[seriesIdx];
            
            // Don't draw points if data is too dense (e.g. Live stream)
            if (idx1 - idx0 > 60) return false;

            ctx.beginPath();
            const size = 4 * (window.devicePixelRatio || 1);
            for (let j = idx0; j <= idx1; j++) {
               const yVal = yData[j];
               if (yVal == null) continue;
               const cx = Math.round(u.valToPos(xData[j], 'x', true));
               const cy = Math.round(u.valToPos(yVal, series.scale!, true));
               
               for (let k = 0; k < 6; k++) {
                 const angle = (Math.PI / 3) * k; // Flat-top hex
                 const px = cx + size * Math.cos(angle);
                 const py = cy + size * Math.sin(angle);
                 if (k === 0) ctx.moveTo(px, py);
                 else ctx.lineTo(px, py);
               }
               ctx.closePath();
            }
            
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(2, 6, 12, 0.9)';
            ctx.fill();
            ctx.strokeStyle = series.stroke as string;
            ctx.lineWidth = 1.5 * (window.devicePixelRatio || 1);
            ctx.stroke();
            
            return undefined;
          }
        }
      });
    }

    const font = '10px monospace';
    const axesConfig: uPlot.Axis[] = [];
    
    if (showAxes) {
      axesConfig.push({
        show: true,
        stroke: textColor,
        font,
        grid: { show: showGrid, stroke: gridColor, width: 1 },
        ticks: { show: true, stroke: gridColor, width: 1 }
      });
      // Primary Y
      axesConfig.push({
        show: true,
        scale: 'y',
        stroke: textColor,
        font,
        grid: { show: showGrid, stroke: gridColor, width: 1 },
        ticks: { show: true, stroke: gridColor, width: 1 }
      });
      // Secondary Y (if dualAxis)
      if (dualAxis) {
        axesConfig.push({
          show: true,
          side: 1, // Right side
          scale: 'y2',
          stroke: textColor,
          font,
          grid: { show: false },
          ticks: { show: true, stroke: gridColor, width: 1 }
        });
      }
    } else {
      axesConfig.push({ show: false });
      axesConfig.push({ show: false });
    }

    let tooltipEl: HTMLDivElement | null = null;
    const legendHeight = showLegend ? 36 : 0;
    const syncPubSub = syncGroup ? uPlot.sync(syncGroup) : undefined;

    const scalesConfig: uPlot.Scales = {};
    if (liveMode) {
      scalesConfig.x = { time: true, auto: false };
    } else if (type === 'bar') {
      scalesConfig.x = {
        range: (_u, min, max) => [min - 0.5, max + 0.5]
      };
    }

    const opts: uPlot.Options = {
      width: container.clientWidth || 300,
      height: (container.clientHeight || 120) - legendHeight,
      scales: scalesConfig,
      axes: axesConfig,
      legend: { show: showLegend },
      cursor: {
        show: true,
        x: true,
        y: false,
        drag: { setScale: false },
        sync: syncPubSub ? { key: syncPubSub.key } : undefined,
      },
      series: series,
      padding: showAxes ? [10, dualAxis ? 40 : 10, 10, 10] : [8, 8, 8, 8],
      hooks: {
        init: [
          (u) => {
            if (showTooltip) {
              tooltipEl = document.createElement('div');
              tooltipEl.className = 'ruri-chart-tooltip absolute p-2.5 font-mono text-xs pointer-events-none z-50 backdrop-blur-md border rounded shadow-lg min-w-[130px]';
              tooltipEl.style.display = 'none';
              tooltipEl.style.background = 'rgba(10, 15, 25, 0.9)';
              tooltipEl.style.borderColor = `rgba(${primaryRgb}, 0.4)`;
              tooltipEl.style.color = `#ffffff`;
              u.root.querySelector('.u-over')?.appendChild(tooltipEl);
            }
          }
        ],
        setCursor: [
          (u) => {
            const { idx } = u.cursor;
            if (idx == null || idx < 0 || !u.data || !u.data[0] || u.data[0][idx] == null) {
              if (tooltipEl) tooltipEl.style.display = 'none';
              return;
            }
            
            const snappedX = Math.round(u.valToPos(u.data[0][idx], 'x'));
            if (isNaN(snappedX) || snappedX < 0) {
              if (tooltipEl) tooltipEl.style.display = 'none';
              return;
            }

            const cursorX = u.root.querySelector('.u-cursor-x') as HTMLElement;
            if (cursorX) {
              cursorX.style.transform = `translateX(${snappedX}px)`;
              cursorX.style.left = '0px';
            }

            if (showTooltip && tooltipEl) {
              const isLight = document.documentElement.getAttribute('data-theme') === 'light';
              tooltipEl.style.background = isLight ? 'rgba(245, 248, 255, 0.95)' : 'rgba(10, 15, 25, 0.9)';
              tooltipEl.style.color = isLight ? '#000000' : '#ffffff';
              tooltipEl.style.borderColor = `rgba(${primaryRgb}, ${isLight ? '0.3' : '0.4'})`;

              const xVal = u.data[0][idx];
              const formattedX = liveMode && typeof xVal === 'number' ? new Date(xVal).toLocaleTimeString() : `X: ${xVal}`;
              
              let html = `<div class="font-bold text-xs border-b ${isLight ? 'border-black/20' : 'border-white/20'} pb-1 mb-1.5 font-mono text-ruriPrimary">${formattedX}</div>`;
              for (let i = 1; i < u.series.length; i++) {
                const s = u.series[i];
                const val = u.data[i][idx];
                const stroke = (s.stroke as string) || `rgb(${primaryRgb})`;
                const label = s.label || `Series ${i}`;
                const formattedVal = val != null ? (typeof val === 'number' ? (Number.isInteger(val) ? val.toString() : val.toFixed(1)) : String(val)) : 'N/A';
                
                html += `<div class="flex items-center justify-between gap-4 text-[11px] font-mono leading-tight py-0.5">
                  <span class="flex items-center gap-1.5 opacity-95">
                    <span class="inline-block w-2 h-2 rounded-sm" style="background:${stroke}"></span>
                    ${label}
                  </span>
                  <span class="font-bold" style="color:${stroke}">${formattedVal}</span>
                </div>`;
              }
              
              tooltipEl.innerHTML = html;
              tooltipEl.style.display = 'block';

              const over = u.root.querySelector('.u-over') as HTMLElement;
              const overWidth = over ? over.clientWidth : 300;
              const tooltipWidth = tooltipEl.offsetWidth || 140;
              let posX = snappedX + 12;
              if (posX + tooltipWidth > overWidth) {
                posX = snappedX - tooltipWidth - 12;
              }
              tooltipEl.style.left = `${Math.max(4, posX)}px`;
              tooltipEl.style.top = `8px`;
            }
          }
        ]
      }
    };

    if (container.id && window.ruriCharts[container.id]) {
      window.ruriCharts[container.id].destroy();
    }

    const chart = new uPlot(opts, uPlotData, container);
    if (container.id) {
       window.ruriCharts[container.id] = chart;
    }

    const ro = new ResizeObserver(() => {
      if (!document.body.contains(container)) {
        ro.disconnect();
        return;
      }
      const newWidth = container.clientWidth;
      const newHeight = (container.clientHeight || 120) - legendHeight;
      if (newWidth > 0 && newHeight > 0) {
        try {
          chart.setSize({ width: newWidth, height: newHeight });
        } catch (_) {}
      }
    });
    ro.observe(container);

    // If liveMode is active, simulate continuous smooth data streaming
    if (liveMode) {
      let lastDataPush = Date.now();
      const timeWindow = 10000; // 10 seconds of history visible
      
      const tick = () => {
        if (!document.body.contains(container)) return; // Stop if removed
        
        const now = Date.now();
        // Smooth pan the X axis
        chart.setScale('x', { min: now - timeWindow, max: now });

        // Add new data point every 500ms
        if (now - lastDataPush > 500) {
          lastDataPush = now;
          const newX = [...chart.data[0], now];
          const newData = [newX];
          
          for (let i = 1; i < chart.data.length; i++) {
            const sData = chart.data[i] as number[];
            const lastVal = sData[sData.length - 1] ?? 50;
            // Random walk for demo
            const nextVal = Math.max(0, lastVal + (Math.random() - 0.5) * 15);
            newData.push([...sData, nextVal]);
          }
          
          // Cleanup old data falling out of the window to prevent memory leaks
          while (newData[0][0] < now - timeWindow - 2000) {
            for (let i = 0; i < newData.length; i++) {
              newData[i].shift();
            }
          }
          
          // false flag prevents zoom reset
          chart.setData(newData as uPlot.AlignedData, false);
        }
        
        requestAnimationFrame(tick);
      };
      
      requestAnimationFrame(tick);
    }
  });
}


function initDialogs() {
  const getFocusableElements = (element: HTMLElement) => {
    return Array.from(element.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )) as HTMLElement[];
  };

  const closeDialog = (dialog: HTMLElement, action: 'ok' | 'cancel' | 'abort') => {
    dialog.classList.add('hidden');
    dialog.classList.remove('flex');
    dialog.dispatchEvent(new CustomEvent('ruri:dialog-close', { 
      bubbles: true, 
      detail: { action } 
    }));
  };

  const openDialog = (dialog: HTMLElement) => {
    dialog.classList.remove('hidden');
    dialog.classList.add('flex');
    dialog.dispatchEvent(new CustomEvent('ruri:dialog-open', { bubbles: true }));
    const focusable = getFocusableElements(dialog);
    if (focusable.length > 0) {
      focusable[0].focus();
    }
  };

  // Keyboard Escape Key listener (Abort state)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openDialogs = document.querySelectorAll('.ruri-dialog-backdrop.flex, [data-ruri-dialog].flex');
      openDialogs.forEach((dialog) => {
        closeDialog(dialog as HTMLElement, 'abort');
      });
    }
  });

  // Global click delegate for triggers and close actions
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    // Trigger button: [data-ruri-dialog-trigger="id"] or label[for="id"]
    const trigger = target.closest('[data-ruri-dialog-trigger], label[for]') as HTMLElement | null;
    if (trigger) {
      const modalId = trigger.getAttribute('data-ruri-dialog-trigger') || trigger.getAttribute('for');
      if (modalId) {
        const dialog = document.getElementById(modalId);
        if (dialog && (dialog.classList.contains('ruri-dialog-backdrop') || dialog.hasAttribute('data-ruri-dialog'))) {
          e.preventDefault();
          openDialog(dialog);
          return;
        }
      }
    }

    // Close button: [data-ruri-dialog-close] or [data-dialog-close]
    const closeBtn = target.closest('[data-ruri-dialog-close], [data-dialog-close]') as HTMLElement | null;
    if (closeBtn) {
      const dialog = closeBtn.closest('.ruri-dialog-backdrop, [data-ruri-dialog]') as HTMLElement | null;
      if (dialog) {
        e.preventDefault();
        const actionState = (closeBtn.getAttribute('data-ruri-dialog-close') || 'abort') as 'ok' | 'cancel' | 'abort';
        closeDialog(dialog, actionState);
      }
    }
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

    // Touch fallback: Long press to show tooltip
    let touchTimer: ReturnType<typeof setTimeout>;
    trigger.addEventListener('touchstart', () => {
      touchTimer = setTimeout(() => {
        show();
      }, 400); // 400ms long press
    }, { passive: true });

    trigger.addEventListener('touchend', () => {
      clearTimeout(touchTimer);
      // Let it linger slightly before hiding, or let blur handle it if they tap elsewhere.
      setTimeout(hide, 1500);
    });

    trigger.addEventListener('touchcancel', () => {
      clearTimeout(touchTimer);
      hide();
    });
  });
}
function initSwipeNav() {
  let startX = 0;
  document.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const isOpen = document.body.classList.contains('nav-open');

    // Swipe right (> 60px from left edge) → open
    if (!isOpen && dx > 60 && startX < 40) {
      document.body.classList.add('nav-open');
      fetch('/toggle-nav', { method: 'POST' }).catch(() => document.body.classList.remove('nav-open'));
    }

    // Swipe left (> 60px) when open → close
    if (isOpen && dx < -60) {
      document.body.classList.remove('nav-open');
      fetch('/toggle-nav', { method: 'POST' }).catch(() => document.body.classList.add('nav-open'));
    }
  }, { passive: true });
}

function initNavToggle() {
  // Use event delegation on document so it handles HTMX re-renders smoothly
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const toggleBtn = target.closest('.ruri-nav-toggle');

    if (toggleBtn) {
      e.preventDefault();
      const isOpen = document.body.classList.toggle('nav-open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.cookie = `nav-open=${isOpen}; path=/; max-age=86400`;
      return;
    }

    // Close mobile nav when clicking a link inside the nav menu
    if (target.closest('.ruri-nav-links a')) {
      document.body.classList.remove('nav-open');
      document.cookie = 'nav-open=false; path=/; max-age=86400';
      return;
    }

    // Close mobile nav when clicking outside the nav element
    if (document.body.classList.contains('nav-open') && !target.closest('.ruri-nav')) {
      document.body.classList.remove('nav-open');
      document.cookie = 'nav-open=false; path=/; max-age=86400';
    }
  });
}

function initAll() {
  initThemeToggle();
  initNavToggle();
  initTabs();
  initMotionToggle();
  initBentoTracking();
  initCharts();
  initDialogs();
  initTooltips();
  initSwipeNav();
}

initAll();

document.addEventListener('htmx:load', () => {
  initAll();
});


import { Hono } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import { renderTypographyPage } from './pages/typography'
import { renderPanelsPage } from './pages/panels'
import { renderGraphsPage } from './pages/graphs'
import { renderButtonsPage } from './pages/buttons'
import { renderFormsPage } from './pages/forms'
import { renderFeedbackPage } from './pages/feedback'
import { renderDataPage } from './pages/data'
import { renderOverlaysPage } from './pages/overlays'
import { MetricCard } from '../index'

const app = new Hono()

app.get('/', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderTypographyPage(false))
})

app.get('/panels', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderPanelsPage(false))
})

app.get('/graphs', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderGraphsPage(false))
})

app.get('/buttons', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderButtonsPage(false))
})

app.get('/forms', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderFormsPage(false))
})

app.get('/feedback', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderFeedbackPage(false))
})

app.get('/data', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderDataPage(false))
})

app.get('/overlays', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderOverlaysPage(false))
})

app.get('/api/metrics', (c) => {
  const cpuVal = (10 + Math.random() * 15).toFixed(1)
  const progress = Math.round(Number(cpuVal) * 4)
  return c.html(
    <MetricCard
      id="live-cpu-metric"
      label="CPU load // LIVE" 
      value={cpuVal} 
      unit="%" 
      progress={progress} 
      hx-get="/api/metrics" 
      hx-trigger="every 4s" 
      hx-swap="outerHTML" 
    />
  )
})

app.post('/toggle-nav', (c) => {
  const isOpened = getCookie(c, 'nav-open') === 'true'
  setCookie(c, 'nav-open', isOpened ? 'false' : 'true')

  const hxCurrentUrl = c.req.header('hx-current-url') || c.req.header('referer') || 'http://localhost/'
  const path = new URL(hxCurrentUrl, 'http://localhost').pathname

  if (path === '/panels') return c.html(renderPanelsPage(!isOpened))
  if (path === '/graphs') return c.html(renderGraphsPage(!isOpened))
  if (path === '/buttons') return c.html(renderButtonsPage(!isOpened))
  if (path === '/forms') return c.html(renderFormsPage(!isOpened))
  if (path === '/feedback') return c.html(renderFeedbackPage(!isOpened))
  if (path === '/data') return c.html(renderDataPage(!isOpened))
  if (path === '/overlays') return c.html(renderOverlaysPage(!isOpened))

  return c.html(renderTypographyPage(!isOpened))
})

export default app

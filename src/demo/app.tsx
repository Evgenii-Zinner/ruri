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
import { renderSpinnersPage } from './pages/spinners'
import { MetricCard } from '../index'

const app = new Hono()

app.get('/', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderTypographyPage(false, '/'))
})

app.get('/panels', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderPanelsPage(false, '/panels'))
})

app.get('/graphs', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderGraphsPage(false, '/graphs'))
})

app.get('/buttons', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderButtonsPage(false, '/buttons'))
})

app.get('/forms', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderFormsPage(false, '/forms'))
})

app.get('/feedback', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderFeedbackPage(false, '/feedback'))
})

app.get('/data', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderDataPage(false, '/data'))
})

app.get('/overlays', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderOverlaysPage(false, '/overlays'))
})

app.get('/spinners', (c) => {
  setCookie(c, 'nav-open', 'false')
  return c.html(renderSpinnersPage(false, '/spinners'))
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

  if (path === '/panels') return c.html(renderPanelsPage(!isOpened, path))
  if (path === '/graphs') return c.html(renderGraphsPage(!isOpened, path))
  if (path === '/buttons') return c.html(renderButtonsPage(!isOpened, path))
  if (path === '/forms') return c.html(renderFormsPage(!isOpened, path))
  if (path === '/feedback') return c.html(renderFeedbackPage(!isOpened, path))
  if (path === '/data') return c.html(renderDataPage(!isOpened, path))
  if (path === '/overlays') return c.html(renderOverlaysPage(!isOpened, path))
  if (path === '/spinners') return c.html(renderSpinnersPage(!isOpened, path))

  return c.html(renderTypographyPage(!isOpened, '/'))
})

export default app

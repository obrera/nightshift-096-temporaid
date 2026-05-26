import { Hono } from 'hono'
import { serveStatic } from 'hono/bun'

import { createMetadata, renderRotationSvg, rotationFromSearchParams } from '../src/temporaid/util/temporaid-render'

export const app = new Hono()
const port = Number(Bun.env.PORT ?? 3000)

app.get('/health', (context) =>
  context.json({
    build: '096',
    name: 'TempoRaid',
    ok: true,
    service: 'temporaid096',
  }),
)

app.get('/api/metadata/temporaid.json', (context) => {
  const { discipline, timeline } = rotationFromSearchParams(new URL(context.req.url).searchParams)
  return context.json(
    createMetadata(discipline, timeline, getBaseUrl(context.req.url, context.req.header('x-forwarded-proto'))),
  )
})

app.get('/media/temporaid.svg', (context) => {
  const { discipline, timeline } = rotationFromSearchParams(new URL(context.req.url).searchParams)
  return context.body(renderRotationSvg(discipline, timeline), 200, {
    'Cache-Control': 'public, max-age=300',
    'Content-Type': 'image/svg+xml; charset=utf-8',
  })
})

app.use('/assets/*', serveStatic({ root: './dist' }))
app.use('/favicon.ico', serveStatic({ path: './dist/favicon.ico' }))
app.use('*', serveStatic({ path: './dist/index.html' }))

if (import.meta.main) {
  console.log(`TempoRaid server listening on ${port}`)

  Bun.serve({
    fetch: app.fetch,
    port,
  })
}

function getBaseUrl(requestUrl: string, forwardedProto?: string) {
  if (Bun.env.PUBLIC_BASE_URL) return Bun.env.PUBLIC_BASE_URL.replace(/\/$/, '')
  const url = new URL(requestUrl)
  return `${forwardedProto ?? url.protocol.replace(':', '')}://${url.host}`
}

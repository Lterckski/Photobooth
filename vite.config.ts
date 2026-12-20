import os from 'node:os'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

interface StoredCard {
  buffer: Buffer
  filename: string
  createdAt: number
}

function getLanIp(): string | null {
  const nets = os.networkInterfaces()
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] ?? []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address
      }
    }
  }
  return null
}

function photoSharePlugin(): Plugin {
  const store = new Map<string, StoredCard>()
  const MAX_STORED = 50

  const attach = (middlewares: { use: (fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void) => void }) => {
    middlewares.use((req, res, next) => {
      const url = new URL(req.url || '/', 'http://localhost')

      // 1. Return LAN origin so QR codes work from phones on the same Wi-Fi
      if (req.method === 'GET' && url.pathname === '/api/host-info') {
        const lanIp = getLanIp()
        const hostHeader = req.headers.host || 'localhost:5173'
        const port = hostHeader.includes(':') ? hostHeader.split(':')[1] : '5173'
        const origin = lanIp ? `http://${lanIp}:${port}` : `http://${hostHeader}`
        res.statusCode = 200
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ origin, lanIp }))
        return
      }

      // 2. Store a rendered card PNG for QR download
      if (req.method === 'POST' && url.pathname === '/api/share') {
        const chunks: Buffer[] = []
        req.on('data', (chunk: Buffer) => chunks.push(chunk))
        req.on('end', () => {
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
              id?: string
              filename?: string
              dataUrl?: string
            }
            const id = String(body.id || Date.now()).replace(/[^a-zA-Z0-9_-]/g, '')
            const raw = String(body.dataUrl || '')
            const base64 = raw.replace(/^data:image\/png;base64,/, '')
            if (!id || !base64) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Missing id or dataUrl' }))
              return
            }
            const buffer = Buffer.from(base64, 'base64')
            const filename = String(body.filename || `kd-studio-card-${id}.png`).replace(/[^a-zA-Z0-9._-]/g, '_')

            // Cap in-memory store
            if (store.size >= MAX_STORED) {
              const oldest = store.keys().next().value
              if (oldest) store.delete(oldest)
            }
            store.set(id, { buffer, filename, createdAt: Date.now() })

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, id, downloadPath: `/download/${id}` }))
          } catch {
            res.statusCode = 400
            res.end(JSON.stringify({ error: 'Invalid JSON payload' }))
          }
        })
        return
      }

      // 3. Raw PNG download endpoint
      const pngMatch = url.pathname.match(/^\/api\/card\/([a-zA-Z0-9_-]+)\.png$/)
      if (req.method === 'GET' && pngMatch) {
        const item = store.get(pngMatch[1])
        if (!item) {
          res.statusCode = 404
          res.end('Card not found or expired.')
          return
        }
        const download = url.searchParams.get('dl') === '1'
        res.statusCode = 200
        res.setHeader('Content-Type', 'image/png')
        res.setHeader('Cache-Control', 'no-store')
        if (download) {
          res.setHeader('Content-Disposition', `attachment; filename="${item.filename}"`)
        }
        res.end(item.buffer)
        return
      }

      // 4. Mobile-friendly QR download landing page
      const pageMatch = url.pathname.match(/^\/download\/([a-zA-Z0-9_-]+)$/)
      if (req.method === 'GET' && pageMatch) {
        const id = pageMatch[1]
        const item = store.get(id)
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        if (!item) {
          res.statusCode = 404
          res.end(`<!doctype html><html><body style="font-family:system-ui,sans-serif;text-align:center;padding:48px;background:#fff3b0;color:#3b0a0c;"><h1>Photo expired</h1><p>Please take a new photo at the KD.STUDIO booth.</p></body></html>`)
          return
        }
        res.statusCode = 200
        res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>KD.STUDIO — Download Your Card</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0; min-height: 100vh; display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 20px; padding: 24px;
      background: #fff3b0; color: #3b0a0c; font-family: system-ui, -apple-system, sans-serif;
    }
    .brand { font-weight: 900; font-size: 26px; letter-spacing: -0.02em; }
    .card-img {
      width: min(340px, 86vw); height: auto; border-radius: 18px;
      box-shadow: 0 18px 40px rgba(59, 10, 12, 0.25); display: block;
    }
    .btn {
      display: inline-block; background: #9e2a2b; color: #fff; text-decoration: none;
      font-weight: 800; font-size: 17px; letter-spacing: 0.06em; text-transform: uppercase;
      padding: 16px 32px; border-radius: 12px; box-shadow: 0 4px 0 rgba(0,0,0,0.2);
    }
    .hint { font-size: 13px; opacity: 0.7; text-align: center; max-width: 300px; margin: 0; }
  </style>
</head>
<body>
  <div class="brand">KD.STUDIO</div>
  <img class="card-img" src="/api/card/${id}.png" alt="Your trading card" />
  <a class="btn" href="/api/card/${id}.png?dl=1" download="${item.filename}">Download Photo</a>
  <p class="hint">On iPhone, you can also press and hold the card above and tap "Save to Photos".</p>
</body>
</html>`)
        return
      }

      next()
    })
  }

  return {
    name: 'kd-studio-photo-share',
    configureServer(server) {
      attach(server.middlewares)
    },
    configurePreviewServer(server) {
      attach(server.middlewares)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), photoSharePlugin()],
  server: { host: true },
})

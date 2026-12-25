import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { Buffer } from 'node:buffer'
import pageDataPlugin from './vitePageDataPlugin.js'

const eventFields = [
  'title',
  'role',
  'date',
  'year',
  'category',
  'description',
  'status',
  'scale',
  'icon',
  'vibeColor',
]

const saveEventsPlugin = () => ({
  name: 'save-events-to-source',
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      if (request.url !== '/__events/save') {
        next()
        return
      }

      const host = request.headers.host
      const protocol = request.socket.encrypted ? 'https:' : 'http:'
      const origin = request.headers.origin
      let isLocalOrigin = false

      try {
        const requestHost = new URL(`${protocol}//${host}`).hostname
        isLocalOrigin =
          ['localhost', '127.0.0.1', '[::1]', '::1'].includes(requestHost) &&
          origin === `${protocol}//${host}`
      } catch {
        isLocalOrigin = false
      }

      if (!isLocalOrigin) {
        response.writeHead(403, { 'Content-Type': 'application/json' })
        response.end(JSON.stringify({ error: 'Saving is available only from the local development site.' }))
        return
      }

      if (request.method !== 'POST') {
        response.writeHead(405, { 'Content-Type': 'application/json' })
        response.end(JSON.stringify({ error: 'Use POST to save events.' }))
        return
      }

      if (!request.headers['content-type']?.startsWith('application/json')) {
        response.writeHead(415, { 'Content-Type': 'application/json' })
        response.end(JSON.stringify({ error: 'Send events as JSON.' }))
        return
      }

      const chunks = []
      let bodySize = 0
      let bodyTooLarge = false

      request.on('data', (chunk) => {
        bodySize += chunk.length
        if (bodySize > 1024 * 1024) {
          bodyTooLarge = true
          return
        }
        chunks.push(chunk)
      })

      request.on('end', async () => {
        if (bodyTooLarge) {
          response.writeHead(413, { 'Content-Type': 'application/json' })
          response.end(JSON.stringify({ error: 'The events data is too large to save.' }))
          return
        }

        try {
          const events = JSON.parse(Buffer.concat(chunks).toString('utf8'))
          const validEvents =
            Array.isArray(events) &&
            events.length <= 500 &&
            events.every(
              (event) =>
                event &&
                typeof event === 'object' &&
                eventFields.every(
                  (field) =>
                    typeof event[field] === 'string' &&
                    event[field].length <= (field === 'description' ? 2000 : 200),
                ) &&
                /^#[0-9a-f]{6}$/i.test(event.vibeColor),
            )

          if (!validEvents) {
            response.writeHead(400, { 'Content-Type': 'application/json' })
            response.end(JSON.stringify({ error: 'One or more event entries are invalid.' }))
            return
          }

          const source = `const events = ${JSON.stringify(events, null, 2)};\n\nexport default events;\n`
          await writeFile(resolve(server.config.root, 'src', 'data', 'events.js'), source, 'utf8')
          response.writeHead(200, { 'Content-Type': 'application/json' })
          response.end(JSON.stringify({ message: 'Events saved to src/data/events.js.' }))
        } catch (error) {
          if (error instanceof SyntaxError) {
            response.writeHead(400, { 'Content-Type': 'application/json' })
            response.end(JSON.stringify({ error: 'The events data could not be read.' }))
            return
          }

          server.config.logger.error(`Could not save events: ${error.message}`)
          response.writeHead(500, { 'Content-Type': 'application/json' })
          response.end(JSON.stringify({ error: 'The events file could not be saved.' }))
        }
      })
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), saveEventsPlugin(), pageDataPlugin()],
})

import type { IncomingMessage, ServerResponse } from 'node:http'

import { fallback, runCharacterTurn } from '../server/character-chat.js'

const maxBodyBytes = 32 * 1024
const requests = new Map<string, number>()
let windowStart = Date.now()

// 인스턴스 내 연속 호출을 제한한다. 외부에서 지정한 IP 헤더는 로컬 서버에서 신뢰하지 않는다.
function withinLimit(req: IncomingMessage) {
  if (Date.now() - windowStart >= 60_000) {
    windowStart = Date.now()
    requests.clear()
  }
  const forwarded = process.env.VERCEL && req.headers['x-real-ip']
  const ip = typeof forwarded === 'string' ? forwarded : req.socket.remoteAddress ?? 'local'
  const count = (requests.get(ip) ?? 0) + 1
  requests.set(ip, count)
  return count <= 20
}

async function readBody(req: IncomingMessage) {
  if (Number(req.headers['content-length']) > maxBodyBytes) return null
  // Vercel은 JSON 본문을 제공하고 Vite는 Node 스트림을 전달한다.
  if ('body' in req && req.body !== undefined) return req.body
  let size = 0
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > maxBodyBytes) return null
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export async function handleChat(req: IncomingMessage, res: ServerResponse, env: NodeJS.ProcessEnv) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.writeHead(405).end('{}')
    return
  }
  const controller = new AbortController()
  res.once('close', () => controller.abort())
  try {
    const origin = req.headers.origin
    if ((origin && new URL(origin).host !== req.headers.host) || !req.headers['content-type']?.startsWith('application/json')) {
      res.writeHead(403).end('{}')
      return
    }
    const body = await readBody(req)
    if (!body || typeof body !== 'object' || body.characterId !== 'luna') {
      res.writeHead(400).end(JSON.stringify(fallback()))
      return
    }
    const turn = withinLimit(req) ? await runCharacterTurn(body, env, controller.signal) : fallback('limit')
    if (!res.destroyed) res.end(JSON.stringify(turn))
  } catch {
    if (!res.destroyed) res.end(JSON.stringify(fallback()))
  }
}

export default function chat(req: IncomingMessage, res: ServerResponse) {
  return handleChat(req, res, process.env)
}

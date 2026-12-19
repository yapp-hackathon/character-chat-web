import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from 'vite'

import { handleChat } from './api/chat.ts'

function installChat(server: ViteDevServer | PreviewServer) {
  const env = loadEnv(server.config.mode, server.config.envDir, 'OPENAI_')
  server.middlewares.use((req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/chat') return next()
    void handleChat(req, res, env)
  })
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: 'luna-chat', configureServer: installChat, configurePreviewServer: installChat },
  ],
  resolve: { alias: { '@': '/src' } },
})

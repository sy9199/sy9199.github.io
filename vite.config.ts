import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN } = loadEnv(
    mode,
    '.',
    ['CODESPACE_NAME', 'GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN'],
  )

  function portOptions(port: number) {
    const codespacesHost = CODESPACE_NAME && GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
      ? `${CODESPACE_NAME}-${port}.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
      : undefined

    return {
      host: '0.0.0.0',
      strictPort: true,
      port,
      allowedHosts: codespacesHost ? [codespacesHost] : [],
    }
  }

  return {
    plugins: [react()],
    resolve: { tsconfigPaths: true },
    server: portOptions(5173),
    preview: portOptions(4173),
  }
})

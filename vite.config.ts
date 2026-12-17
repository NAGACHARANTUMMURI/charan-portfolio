import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readdirSync } from 'node:fs'
function seo(url: string): Plugin {
  return { name: 'seo',
    transformIndexHtml: () => url ? [
      { tag: 'link', attrs: { rel: 'canonical', href: url + '/' } },
      { tag: 'meta', attrs: { property: 'og:url', content: url + '/' } },
      { tag: 'meta', attrs: { property: 'og:image', content: url + '/og.png' } }] : [],
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n' + (url ? `Sitemap: ${url}/sitemap.xml\n` : '') })
      if (url) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>` })
    } }
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const url = (env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL : '')).replace(/\/$/, '')
  return {
  plugins: [react(), tailwindcss(), seo(url)],
  // lists public/ at build time, so missing files never produce broken links
  define: { __FILES__: JSON.stringify(readdirSync('public', { recursive: true }).map(f => String(f).replace(/\\/g, '/'))) },
}})

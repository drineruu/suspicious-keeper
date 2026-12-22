import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const PUBLIC_FILES = [
  'favicon.png',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
]

// Writes dist/sw.js with the list of built files, so the app works offline.
function serviceWorker() {
  return {
    name: 'service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const template = readFileSync(new URL('./src/pwa/sw.template.js', import.meta.url), 'utf8')
      const hash = createHash('sha256').update(template)

      for (const name of Object.keys(bundle).sort()) {
        hash.update(name).update(bundle[name].code ?? bundle[name].source)
      }
      for (const name of PUBLIC_FILES) {
        hash.update(readFileSync(new URL(`./public/${name}`, import.meta.url)))
      }

      const built = Object.keys(bundle).filter((name) => name !== 'index.html')
      const files = ['./', ...built, ...PUBLIC_FILES]

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: template
          .replace('__VERSION__', hash.digest('hex').slice(0, 12))
          .replace('__FILES__', JSON.stringify(files, null, 2)),
      })
    },
  }
}

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [vue(), tailwindcss(), serviceWorker()],
})

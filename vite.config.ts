import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        const base = path.resolve(__dirname, 'src/assets')
        const resolved = path.resolve(base, filename)
        // Reject traversal outside src/assets (e.g. "figma:asset/../../.env")
        if (resolved !== base && !resolved.startsWith(base + path.sep)) {
          throw new Error(`figma:asset path escapes src/assets: ${filename}`)
        }
        return resolved
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  css: {
    // Pin an empty PostCSS config. Without this, Vite walks up the directory
    // tree and picks up a parent project config, which fails to load its
    // plugins. Tailwind v4 runs through @tailwindcss/vite, not PostCSS.
    postcss: { plugins: [] },
  },

  server: {
    // Never expose the dev server on the LAN. It has a large attack surface
    // (it can read files outside the project), so it must stay on loopback.
    host: '127.0.0.1',
    strictPort: true,
    fs: {
      // Confine served files to the project directory.
      strict: true,
      allow: ['.'],
      deny: ['.env', '.env.*', '**/.env', '**/.env.*', '**/*.pem', '**/*.key'],
    },
    watch: {
      // Windows throws EBUSY when a watched file is briefly locked
      // (open in an image editor, or being scanned). Polling avoids the crash.
      usePolling: true,
      interval: 300,
      ignored: ['**/node_modules/**', '**/dist/**', '**/.git/**'],
    },
  },

  preview: {
    host: '127.0.0.1',
  },

  build: {
    // Do not ship source maps to production; they expose full source code.
    sourcemap: false,
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})

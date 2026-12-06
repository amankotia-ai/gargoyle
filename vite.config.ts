import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  // BASE_PATH serves the site under a sub-path, e.g. /gargoyle/ for the GitHub Pages review build
  // (scripts/deploy-pages.sh). Unset, the site is served from the root as before.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  // The house scene kit paints its textures in a module Worker (src/site/scene/paint-worker.js).
  worker: { format: 'es' },
  build: isSsrBuild
    ? {
        // SSR bundle: output to dist/.server/ so the prerender script can
        // import it, then the script deletes it after use.
        outDir: 'dist/.server',
        rollupOptions: {
          // Keep SSR bundle as a single file for easy import
          output: { format: 'esm' },
        },
      }
    : {
        // Client build: write dist/.vite/manifest.json so scripts/prerender.js can link each page's own CSS and
        // preload its JS in the static HTML (the script deletes the manifest after use).
        manifest: true,
      },
}));

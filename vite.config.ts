import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/DIA-ORO/',
    plugins: [
      react(),
      tailwindcss(),
      // Rewrites root-relative "/images/...", "/assets/...", and "/src/assets/..."
      // paths in code & HTML so they work inside the /DIA-ORO/ subfolder
      {
        name: 'fix-github-pages-asset-paths',
        apply: 'build',
        transform(code: string, id: string) {
          if (
            id.endsWith('.tsx') ||
            id.endsWith('.ts') ||
            id.endsWith('.jsx') ||
            id.endsWith('.js') ||
            id.endsWith('.css')
          ) {
            return code.replace(
              /(['"`(])\/(images|assets|src\/assets)\//g,
              '$1/DIA-ORO/$2/'
            );
          }
        },
        transformIndexHtml(html: string) {
          return html.replace(
            /(['"`])\/(images|assets|src\/assets)\//g,
            '$1/DIA-ORO/$2/'
          );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

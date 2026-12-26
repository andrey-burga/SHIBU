import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import http from 'http';
import path from 'path';
import {defineConfig} from 'vite';

const LOCAL_API_HOST = '127.0.0.1';
const LOCAL_API_PORT = Number(process.env.API_PORT) || 3001;

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Quiet dev-only proxy to local backend (localhost:3001).
      // When the standalone backend is not running (e.g., preview mode),
      // returns a clean JSON response instead of logging ECONNREFUSED errors.
      {
        name: 'shibui-quiet-api-proxy',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = req.url || '';
            if (!url.startsWith('/api/') && url !== '/api') {
              next();
              return;
            }

            const proxyReq = http.request(
              {
                hostname: LOCAL_API_HOST,
                port: LOCAL_API_PORT,
                path: url,
                method: req.method,
                headers: {
                  ...req.headers,
                  host: `${LOCAL_API_HOST}:${LOCAL_API_PORT}`,
                },
              },
              (proxyRes) => {
                res.statusCode = proxyRes.statusCode || 200;
                for (const [key, value] of Object.entries(proxyRes.headers)) {
                  if (value !== undefined) {
                    res.setHeader(key, value);
                  }
                }
                proxyRes.pipe(res);
              }
            );

            proxyReq.on('error', () => {
              if (res.headersSent) {
                res.end();
                return;
              }
              res.setHeader('Content-Type', 'application/json');
              if (url.startsWith('/api/auth/me')) {
                res.statusCode = 200;
                res.end(JSON.stringify({user: null}));
                return;
              }
              if (url.startsWith('/api/health')) {
                res.statusCode = 503;
                res.end(JSON.stringify({status: 'offline', database: 'disconnected'}));
                return;
              }
              res.statusCode = 503;
              res.end(
                JSON.stringify({
                  error:
                    'El backend local (puerto 3001) no está iniciado. Sigue usando el Modo Free local o inicia server/.',
                })
              );
            });

            req.pipe(proxyReq);
          });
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
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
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

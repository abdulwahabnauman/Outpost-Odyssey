import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';

// Dev middleware to serve /api/space-weather locally matching Vercel serverless behavior
function devSpaceWeatherPlugin(): Plugin {
  return {
    name: 'dev-space-weather-api',
    configureServer(server) {
      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.url && req.url.startsWith('/api/space-weather')) {
          try {
            // Dynamically import API handler in ESM
            const { default: handler } = await server.ssrLoadModule('/api/space-weather.ts');
            // Adapt incoming request to minimal Vercel handler contract
            const urlObj = new URL(req.url, 'http://localhost');
            const query: Record<string, string> = {};
            urlObj.searchParams.forEach((val, key) => { query[key] = val; });

            const vercelReq = {
              ...req,
              query,
              method: req.method,
              headers: req.headers,
            };

            const vercelRes = {
              status(code: number) {
                res.statusCode = code;
                return this;
              },
              setHeader(k: string, v: string) {
                res.setHeader(k, v);
                return this;
              },
              json(body: unknown) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(body));
              },
              send(body: string) {
                res.end(body);
              }
            };

            await handler(vercelReq, vercelRes);
          } catch (err) {
            console.error('Dev API Error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Internal API Server Error', details: String(err) }));
          }
          return;
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), devSpaceWeatherPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});

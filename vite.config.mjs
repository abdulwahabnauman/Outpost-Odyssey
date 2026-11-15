import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const defineConfig = (config) => config;

// Dev middleware to serve /api/space-weather locally matching Vercel serverless behavior
function devSpaceWeatherPlugin() {
  return {
    name: 'dev-space-weather-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && req.url.startsWith('/api/space-weather')) {
          try {
            const { default: handler } = await server.ssrLoadModule('/api/space-weather.ts');
            const urlObj = new URL(req.url, 'http://localhost');
            const query = {};
            urlObj.searchParams.forEach((val, key) => { query[key] = val; });

            const vercelReq = {
              ...req,
              query,
              method: req.method,
              headers: req.headers,
            };

            const vercelRes = {
              status(code) {
                res.statusCode = code;
                return this;
              },
              setHeader(k, v) {
                res.setHeader(k, v);
                return this;
              },
              json(body) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(body));
              },
              send(body) {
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

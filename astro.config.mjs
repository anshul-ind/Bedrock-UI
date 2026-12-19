
import node from '@astrojs/node';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

// Put the values from .env into process.env, where src/lib reads them.
try {
  process.loadEnvFile();
} catch {
  // No .env file, for example on a host that sets the variables itself.
}

export default defineConfig({
  site: 'https://designs.here',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [react()],

  // Allow your ngrok domain for local development.
  server: {
    allowedHosts: [
      'roving-appraiser-rounding.ngrok-free.dev',
    ],
  },

  vite: {
    plugins: [{
      name: 'media-cache-control',
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          if (request.url?.split('?')[0].startsWith('/media/')) {
            const writeHead = response.writeHead;
            response.writeHead = function (...args) {
              this.setHeader(
                'Cache-Control',
                'public, max-age=31536000, immutable'
              );
              return writeHead.apply(this, args);
            };
          }
          next();
        });
      },
    }],
  },

  // Astro's own dev toolbar sits bottom-centre, exactly where the site's notch is.
  devToolbar: { enabled: false },
});

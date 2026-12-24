import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import { PloneAuroraVitePlugin } from '@plone/aurora/vite';

export default defineConfig({
  // `PloneAuroraVitePlugin()` goes before `reactRouter()`.
  plugins: [PloneAuroraVitePlugin(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 3100,
    watch: {
      // The reports and traces of the acceptance tests: a change there is no
      // reason to reload the page under test.
      ignored: ['**/acceptance/**', '**/playwright-report/**'],
    },
  },
});

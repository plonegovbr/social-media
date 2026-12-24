import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

/**
 * The Vite configuration of the Storybook, instead of the app's
 * `vite.config.ts`: the app's plugins build a React Router app, which a
 * Storybook isn't.
 *
 * The stories import the add-on's source, which the Storybook compiles with
 * them. React is resolved from this app, wherever the importing file is, so
 * that the add-on and the Storybook share one copy of it.
 */
export default defineConfig({
  plugins: [tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom', 'storybook', '@storybook/addon-docs'],
  },
});

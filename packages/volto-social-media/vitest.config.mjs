import { defineConfig } from 'vitest/config';
import voltoVitestConfig from '@plone/volto/vitest.config.mjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// This package lives in `packages/`, beside the Volto app in `volto/`, so Vite
// serves only this package's files unless the repository is allowed. Allow it
// for the Volto project, which runs the tests of this package.
const repository = path.resolve(__dirname, '../..');

export default defineConfig({
  test: {
    projects: voltoVitestConfig.test.projects
      .filter((project) => project.test.name === 'volto')
      .map((project) => ({
        ...project,
        server: { fs: { allow: [repository] } },
      })),
  },
});

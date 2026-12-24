import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

/**
 * The Storybook of the Aurora app: the Aurora add-on's stories, as Plone
 * Aurora's Storybook setup runs them: Vite, React 19 and Tailwind.
 *
 * The Volto add-on's stories are in the Volto app's Storybook, which builds
 * with Volto's webpack configuration and React 18; this one does not compose
 * it.
 */
const config: StorybookConfig = {
  stories: [
    {
      directory: '../../packages/aurora-social-media',
      files: '**/*.stories.@(ts|tsx)',
      titlePrefix: 'Aurora add-on',
    },
  ],
  addons: [
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
      },
    },
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: { viteConfigPath: '.storybook/vite.config.ts' },
    },
  },
};

export default config;

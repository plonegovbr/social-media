// The pnpm catalog of Plone Aurora: the versions of the `@plone/*` packages,
// React, React Router and the tools that go with the version of `@plone/aurora`
// in the `configDependencies` of `pnpm-workspace.yaml`. pnpm installs config
// dependencies before it loads this file, so this file loads the catalog of
// Plone Aurora, which the packages use with `catalog:`. A version in the
// `catalog` of `pnpm-workspace.yaml` wins over the one of Plone Aurora.
//
// The `core/` overlay of the image editor's repository is left out: this
// repository develops against the released `@plone/*` packages of the lock file.
module.exports = {
  hooks: {
    updateConfig(config) {
      const aurora = require('./node_modules/.pnpm-config/@plone/aurora/pnpmfile.cjs');
      return aurora.hooks.updateConfig(config);
    },
  },
};

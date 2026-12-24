# @plonegovbr/aurora-social-media

Social media support for Plone Aurora: the Follow Us block, the footer links, the social networks and the social media tags of a page, for the frontend of Plone Aurora.

The add-on needs [`plonegovbr.socialmedia`](https://github.com/plonegovbr/social-media/tree/main/backend) installed on the Plone site, and the shared core [`@plonegovbr/social-media`](https://github.com/plonegovbr/social-media/tree/main/packages/social-media), which it depends on. The Volto counterpart is [`@plonegovbr/volto-social-media`](https://github.com/plonegovbr/social-media/tree/main/packages/volto-social-media).

![The Follow Us block in Plone Aurora](https://raw.githubusercontent.com/plonegovbr/social-media/main/docs/docs/_static/screenshots/follow-us-aurora.png)

## What it renders

- **Follow Us block** — the networks the block allows, in the site's order, as icons with their titles.
- **Social networks** — the icons of the site's networks, from the same catalogue of networks as Volto.
- **Social media tags** — the Open Graph and Twitter tags of a page, from the site's settings.
- **Footer slot** — the site's links, registered in the `footer` slot. Plone Aurora 1.0.0-alpha.39 (`@plone/publicui` 1.0.0-alpha.20) does not render that slot yet.

Plone Aurora 1.0.0-alpha.39 (`@plone/publicui` 1.0.0-alpha.20) does not render these yet, and the add-on's tests mark them as known gaps:

- the footer links, in the footer the publicui renders;
- the social links table of a page's edit form, which the sidebar does not show;
- the links of a content view, which the generic view shows as icons under raw field labels only.

The [components page](https://plonegovbr.github.io/social-media/reference/components.html) shows each one side by side with Volto.

## Install

The add-on is developed against Plone Aurora 1.0.0-alpha.39, with `@plone/aurora` 1.0.0-alpha.39 and the `@plone/*` packages of its catalog. Add it to the dependencies of your Aurora app, and register it in the app's `registry.config.ts`:

```typescript
import { addons } from '@plone/aurora/registry.config';

addons.push('@plonegovbr/aurora-social-media');

export { addons };
```

The app of this repository, [`aurora/`](https://github.com/plonegovbr/social-media/tree/main/aurora), shows the full wiring.

## Develop

Run the tests and the checks of the add-on from the app that develops it, in [`aurora/`](https://github.com/plonegovbr/social-media/tree/main/aurora):

```shell
make install
make test
make lint
```

The stories of the components are in Storybook, which the app builds with `make storybook-build`.

## License

MIT

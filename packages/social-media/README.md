# @plonegovbr/social-media

The shared core of Social Media support for Plone: the catalogue of networks, the schema of a social link, and the helpers that the two frontends share. It has no framework dependency, so Volto and Plone Aurora both use it.

It is consumed by [`@plonegovbr/volto-social-media`](https://github.com/plonegovbr/social-media/tree/main/packages/volto-social-media) and [`@plonegovbr/aurora-social-media`](https://github.com/plonegovbr/social-media/tree/main/packages/aurora-social-media), and it works with the settings that [`plonegovbr.socialmedia`](https://github.com/plonegovbr/social-media/tree/main/backend) stores on the site.

![The social networks of a site, as icons of the Follow Us block](https://raw.githubusercontent.com/plonegovbr/social-media/issues-45-46-47/docs/docs/_static/screenshots/follow-us-volto.png)

## What it exports

- `NETWORKS`, the catalogue of networks, with the id and the title of each one, `networkTitle(id)` and `networkChoices()`, for the choices of a network field.
- `socialMediaSchema(labels, choices)`, the schema of one social link: the network, its title and its target.
- `SETTINGS_BEHAVIOR`, the name of the behavior that stores the site's settings.
- `inheritedData`, the fields of a behavior that the backend expanded with `inherit`, from the closest object that provides the behavior.
- The helpers of an ordered list of rows: `withRowIds`, `movedRows`, `movedIds`, `rowKeys`, `newRowId`, `dialogSchema` and `cellText`.

The types of a social link and of a network are exported with them.

## Build

The core is built once, to `dist/`, as ES modules, CommonJS and type declarations. Both frontend packages import the build, so the build runs before they do:

```shell
pnpm --filter @plonegovbr/social-media build
```

The `install` target of the Volto and Aurora apps runs this build.

## Test

```shell
pnpm --filter @plonegovbr/social-media test
pnpm --filter @plonegovbr/social-media typecheck
```

## License

MIT

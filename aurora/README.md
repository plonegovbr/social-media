# Social media app for Plone Aurora

The Plone Aurora app that develops and tests [`@plonegovbr/aurora-social-media`](https://github.com/plonegovbr/social-media/tree/main/packages/aurora-social-media), against a Plone site of the [`demo`](https://github.com/plonegovbr/social-media/tree/main/backend) project. It is an application, not a package for release: the add-on is consumed from this repository.

The Volto counterpart is the app in [`volto/`](https://github.com/plonegovbr/social-media/tree/main/volto).

![The Follow Us block in the Plone Aurora app](https://raw.githubusercontent.com/plonegovbr/social-media/main/docs/docs/_static/screenshots/follow-us-aurora.png)

## Requirements

- Plone 6.2 backend, with the demo project of [`backend/`](https://github.com/plonegovbr/social-media/tree/main/backend) running on port 55001, as `make acceptance-backend-start` starts it.
- Node.js and pnpm, as the app's `package.json` pins them.

## Install

The app's Makefile installs the dependencies of the app and of the add-on, and builds the shared core first:

```shell
make install
```

## Run

Start the app on port 3100, against the backend:

```shell
make start
```

Or build it and serve the production bundle, on the port set by `PORT` (3101 in the acceptance tests of this repository):

```shell
make build
PORT=3101 pnpm start:prod
```

## Test

```shell
make test
make lint
make typecheck
make storybook-build
make storybook-test
```

The acceptance tests run the app in a browser with Playwright, against the running backend:

```shell
make install-acceptance
make ci-acceptance-test
```

Start the app before the acceptance tests, and point them at it with `FRONTEND_URL`: `make start` for the development server, or `PORT=3101 pnpm start:prod` for the production bundle.

The known gaps of Plone Aurora 1.0.0-alpha.39 (`@plone/publicui` 1.0.0-alpha.20) are marked `test.fixme` in the acceptance tests, with their symptom. The [components page](https://plonegovbr.github.io/social-media/reference/components.html) shows them side by side with Volto.

## Layout

- `app/`, the routes of the Plone Aurora app.
- `acceptance/`, the Playwright tests of the add-on.
- `.storybook/`, the Storybook of the add-on's components.
- `registry.config.ts`, where the app registers the add-on.

## License

MIT

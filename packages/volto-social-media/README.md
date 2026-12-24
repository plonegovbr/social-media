# @plonegovbr/volto-social-media

Social media support for Volto: the links of a site and of a page, the Follow Us block, the footer links and the social media tags, for Volto 19.

The add-on needs [`plonegovbr.socialmedia`](https://github.com/plonegovbr/social-media/tree/main/backend) installed on the Plone site, which stores the links. It depends on the shared core [`@plonegovbr/social-media`](https://github.com/plonegovbr/social-media/tree/main/packages/social-media), and its Plone Aurora counterpart is [`@plonegovbr/aurora-social-media`](https://github.com/plonegovbr/social-media/tree/main/packages/aurora-social-media).

![The footer of a Volto site, with the site's social links](https://raw.githubusercontent.com/plonegovbr/social-media/issues-45-46-47/docs/docs/_static/screenshots/footer-volto.png)

## What it renders

- **Follow Us block** — the networks the block allows, in the site's order, as icons with their titles.
- **Footer slot** — the site's links, in the `followUs` slot of the Volto Light Theme footer, on every page.
- **Social links widget** — the links of a page and of a person, edited in a table of the Social Media section of the form, and shown as icons on the content view.
- **Head tags** — the `fb:app_id`, `twitter:site` and Open Graph tags, read from the site's settings.

The [components page](https://plonegovbr.github.io/social-media/reference/components.html) of the documentation shows each component in Volto and in Plone Aurora.

## Installation

This add-on requires `plonegovbr.socialmedia` installed on the Plone site. It is developed against Volto 19.9.0.

Add `@plonegovbr/volto-social-media` to your `package.json`.

```json
"addons": [
    "@plonegovbr/volto-social-media"
],
"dependencies": {
    "@plonegovbr/volto-social-media": "*"
}
```

Listing the package under `addons` is what registers it: a dependency alone installs the code and renders nothing.

## Development

The app that develops and tests this add-on is in [`volto/`](https://github.com/plonegovbr/social-media/tree/main/volto). Its Makefile builds the shared core before it starts:

```shell
make install
make test
make lint
```

The Storybook of the add-on's components runs from the same app: `make storybook-start`.

## License

MIT

# Demo project of plonegovbr.socialmedia

The `demo` package is the Plone site that develops and tries the social media
add-on. It is an application, not a package for release: it holds the example
content of both frontends, so the add-on's packages stay free of example
content.

- `demo:volto` is the example content for the [Volto frontend](https://github.com/plonegovbr/social-media/tree/main/volto).
- `demo:aurora` is the example content for the [Aurora frontend](https://github.com/plonegovbr/social-media/tree/main/aurora).

Both profiles depend on the add-on's `plonegovbr.socialmedia:default` profile,
which the add-on [README](https://github.com/plonegovbr/social-media/tree/main/packages/plonegovbr-socialmedia#readme)
describes.

## Run it

From the repository root:

```bash
make -C backend install
make -C backend create-site DEMO_PROFILE=volto
make -C backend start
```

`DEMO_PROFILE` is `volto` (the default) or `aurora`. The site is at
<http://localhost:8080/Plone>, with the user `admin` and the password of the
instance configuration.

## Tests

```bash
make -C backend test
```

This runs the tests of the add-on and of the demo project.

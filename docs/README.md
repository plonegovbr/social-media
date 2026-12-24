# Documentation of Social Media support for Plone

The documentation of the social media support for Plone and Volto, built with Sphinx and MyST, with the [Plone Sphinx Theme](https://github.com/plone/plone-sphinx-theme). It is published at [plonegovbr.github.io/social-media](https://plonegovbr.github.io/social-media/).

The documentation builds with the virtual environment of the backend, at the root of the repository, so it needs no environment of its own: there is no `pyproject.toml` or `uv.lock` in this folder.

## Prerequisites

-   [uv](https://docs.astral.sh/uv/) manages the Python environment, at the root of the repository.

To install uv, use the following command, or visit the [uv installation page](https://docs.astral.sh/uv/getting-started/installation/) for alternative methods.

```shell
curl -LsSf https://astral.sh/uv/install.sh | sh
```

## Install the documentation tools

From the `backend` folder, install the documentation requirements into the root virtual environment. It holds the Sphinx tools and Playwright, for the screenshots.

```shell
make install-docs
```

The Makefile of this folder stops with a message if that environment is missing.

## Build the documentation

To build the HTML documentation, issue the following command, from this folder.

```shell
make html
```

To build the HTML documentation and view a live preview while editing, issue the following command.

```shell
make livehtml
```

To check for broken links, issue the following command.

```shell
make linkcheckbroken
```

To check spelling, grammar, and style, issue the following command. Pay attention to errors and warnings: suggestions may be noisy.

```shell
make vale
```

To run the checks in one go, issue the following command.

```shell
make test
```

For the other `make` commands, issue the following command.

```shell
make help
```

## Take the screenshots

The pictures of the [components page](docs/reference/components.md) are taken from the running frontends, on the acceptance site. Start the acceptance backend, Volto on port 3000, and Plone Aurora on port 3101, then run the script from the root of the repository.

```shell
make -C backend acceptance-backend-start
.venv/bin/python docs/scripts/capture_screenshots.py
```

The script saves one PNG per component and frontend in `docs/docs/_static/screenshots/`. Commit the new pictures with the change they show.

## Customize the documentation

The file `docs/conf.py` controls the configuration of the documentation. It has comments for each part, with links to the documentation of the extensions.

Documentation pages are written in MyST Markdown, following the Plone documentation style, in the folders of the four Diataxis sections: tutorials, how-to guides, concepts and reference.

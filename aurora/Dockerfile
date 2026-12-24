# syntax=docker/dockerfile:1
# Built from the repository root: `docker build . -f aurora/Dockerfile`.
# The version of `@plone/aurora` in the `configDependencies` of
# `pnpm-workspace.yaml`. `make build-image` and the CI pass it.
ARG AURORA_VERSION=1.0.0-alpha.39
FROM plone/aurora-builder:${AURORA_VERSION} AS builder

# The app, without what `.dockerignore` lists, over the project of the builder
# image. The builder's pnpm store already has `@plone/aurora` and its
# dependencies: only what this app adds is downloaded.
COPY --chown=node aurora/ /app/
# The workspace in `pnpm-workspace.yaml` names the packages as
# `../packages/<name>`: next to `/app`, they are at `/packages/<name>`.
COPY --chown=node packages/social-media /packages/social-media
COPY --chown=node packages/aurora-social-media /packages/aurora-social-media

RUN <<EOT
    set -e
    # Keep pnpm from asking to recreate `node_modules`: there's no TTY here.
    export CI=true
    pnpm install --frozen-lockfile
    # The add-on imports the shared core, which has no build in the image until
    # it is built here: the app's build fails to resolve its entry without it.
    pnpm --filter @plonegovbr/social-media build
    pnpm build
    # Keep only what the server needs at runtime.
    pnpm install --prod --frozen-lockfile
EOT

FROM plone/aurora-prod-config:${AURORA_VERSION}

LABEL maintainer="PloneGov-BR <gov@plone.org.br>" \
      org.label-schema.name="social-media-aurora" \
      org.label-schema.description="Plone Aurora with the social media add-on." \
      org.label-schema.vendor="PloneGov-BR"

# The image runs `node server.js ./build/server/index.js` on port 3000.
COPY --from=builder /app/ /app/
# The workspace links in `node_modules` point to the packages.
COPY --from=builder /packages/ /packages/

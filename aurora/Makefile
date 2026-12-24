### The Aurora app of the social media add-on: its development, lint, tests,
### Storybook and acceptance tests. Written for GNU Make 3.81 (macOS), so no
### `.ONESHELL`: each recipe line runs on its own.

SHELL := bash
.SHELLFLAGS := -eu -o pipefail -c
.SILENT:
.DELETE_ON_ERROR:
MAKEFLAGS += --warn-undefined-variables
MAKEFLAGS += --no-builtin-rules

CURRENT_DIR := $(dir $(realpath $(lastword $(MAKEFILE_LIST))))

GREEN := $(shell tput setaf 2 2>/dev/null)
RESET := $(shell tput sgr0 2>/dev/null)

# Options of `storybook dev`, such as `--ci --no-open`
STORYBOOK_ARGS ?=
STORYBOOK_BUILD_DIR ?= $(CURRENT_DIR).storybook-build

# The Plone site the app develops against, and the acceptance backend.
PLONE_API_PATH ?= http://localhost:8080/Plone

.PHONY: help
help: ## Show this help
	@echo -e "$$(grep -hE '^\S+:.*##' $(MAKEFILE_LIST) | sed -e 's/:.*##\s*/:/' -e 's/^\(.\+\):\(.*\)/\\x1b[36m\1\\x1b[m:\2/' | column -c2 -t -s :)"

## Development

.PHONY: install
install: ## Install the dependencies of the app and of the add-on, and build the shared core
	@echo "$(GREEN)==> Install$(RESET)"
	pnpm install
	pnpm --filter @plonegovbr/social-media build

.PHONY: start
start: ## Start the app on port 3100, against the backend's site, reloading on changes
	PLONE_API_PATH=$(PLONE_API_PATH) pnpm start

.PHONY: build
build: ## Build a production bundle of the app
	pnpm build

## Quality

.PHONY: typecheck
typecheck: ## Check the types of the app, its Storybook and the add-on
	pnpm typecheck

.PHONY: format
format: ## Format the code
	pnpm prettier:fix
	pnpm lint:fix

.PHONY: lint
lint: ## Lint the code, and check its formatting
	pnpm lint
	pnpm prettier

.PHONY: test
test: ## Run the unit tests
	pnpm test --run

.PHONY: ci-test
ci-test: ## Run the unit tests in CI
	CI=1 pnpm test --run

.PHONY: i18n
i18n: ## Sync i18n: Aurora has no message catalogue of its own, so there is nothing to sync
	@echo "Aurora has no locales of its own: its strings are not in a catalogue"

## Storybook

.PHONY: storybook-start
storybook-start: ## Start the Storybook on port 6107
	@echo "$(GREEN)==> Start Storybook$(RESET)"
	pnpm run storybook $(STORYBOOK_ARGS)

.PHONY: storybook-build
storybook-build: ## Build the Storybook
	@echo "$(GREEN)==> Build Storybook$(RESET)"
	pnpm run storybook-build -o $(STORYBOOK_BUILD_DIR)

.PHONY: storybook-test
storybook-test: ## Test every story of the built Storybook: render, play function and accessibility
	@echo "$(GREEN)==> Test the stories$(RESET)"
	pnpm exec playwright install chromium
	pnpm run storybook-test $(STORYBOOK_BUILD_DIR)

## Acceptance

.PHONY: install-acceptance
install-acceptance: ## Install the Playwright browser of the acceptance tests
	pnpm exec playwright install --with-deps chromium

.PHONY: acceptance-test
acceptance-test: ## Run the acceptance tests in interactive mode
	pnpm exec playwright test --ui

.PHONY: ci-acceptance-test
ci-acceptance-test: ## Run the acceptance tests headless, for CI
	pnpm exec playwright test --reporter=list,html

## Docker

# The image of this app, from repository.toml. Its build context is the
# repository root, where the packages it copies are.
include $(CURRENT_DIR)../repoplone.mk
REPOSITORY_SETTINGS := $(shell $(REPOPLONE) settings dump)
AURORA_IMAGE_NAME := $(shell echo '$(REPOSITORY_SETTINGS)' | jq -r '.components[] | select(.name == "aurora") | .image_name')
AURORA_VERSION := $(shell echo '$(REPOSITORY_SETTINGS)' | jq -r '.components[] | select(.name == "aurora") | .base_package_version')
IMAGE_TAG ?= latest

.PHONY: build-image
build-image: ## Build the Docker image of the app, from the repository root
	@echo "$(GREEN)==> Build the Aurora image$(RESET)"
	DOCKER_BUILDKIT=1 docker build $(CURRENT_DIR).. -t $(AURORA_IMAGE_NAME):$(IMAGE_TAG) -f $(CURRENT_DIR)Dockerfile --build-arg AURORA_VERSION=$(AURORA_VERSION)

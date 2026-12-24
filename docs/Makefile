# Makefile for Sphinx documentation
.DEFAULT_GOAL   = help
SHELL           = bash

# You can set these variables from the command line.
SPHINXOPTS      ?=
PAPER           ?=

# Internal variables.
GREEN=`tput setaf 2`
RESET=`tput sgr0`
SPHINXBUILD     = "$(VENV_BIN)/sphinx-build"
DOCS_DIR        = ./docs/
BUILDDIR        = ./_build
PAPEROPT_a4     = -D latex_paper_size=a4
PAPEROPT_letter = -D latex_paper_size=letter
ALLSPHINXOPTS   = -d $(BUILDDIR)/doctrees $(PAPEROPT_$(PAPER)) $(SPHINXOPTS) $(DOCS_DIR)
VALEFILES       := $(shell find $(DOCS_DIR) -type f -name "*.md" -print)
VALEOPTS        ?=
# The virtual environment of the repository, made by `make -C backend install-docs`
REPOSITORY_FOLDER := $(realpath $(CURDIR)/..)
VENV_BIN        := $(REPOSITORY_FOLDER)/.venv/bin
PYTHON          := $(VENV_BIN)/python

# Add the following 'help' target to your Makefile
# And add help text after each target name starting with '\#\#'
.PHONY: help
help:  # This help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'


# environment management
# The documentation builds with the root virtual environment: see
# `make -C backend install-docs`. Nothing here creates it.
$(PYTHON):  ## Check that the root virtual environment has the documentation tools
	@echo "The documentation tools are missing. Run: make -C backend install-docs"
	@exit 1

.PHONY: install
install: $(PYTHON)  ## Check the documentation requirements

.PHONY: clean
clean:  ## Clean docs build directory
	@rm -rf $(BUILDDIR)
# /environment management


# documentation builders
.PHONY: html
html: $(PYTHON)  ## Build html
	@$(VENV_BIN)/sphinx-build -b html $(ALLSPHINXOPTS) $(BUILDDIR)/html
	@echo
	@echo "Build finished. The HTML pages are in $(BUILDDIR)/html."

.PHONY: livehtml
livehtml: $(PYTHON)  ## Rebuild Sphinx documentation on changes, with live-reload in the browser
	@$(VENV_BIN)/sphinx-autobuild \
		--ignore "*.swp" \
		--port 8050 \
		-b html $(DOCS_DIR) "$(BUILDDIR)/html" $(SPHINXOPTS) $(O)

.PHONY: dirhtml
dirhtml: $(PYTHON)
	@$(VENV_BIN)/sphinx-build -b dirhtml $(ALLSPHINXOPTS) $(BUILDDIR)/dirhtml
	@echo
	@echo "Build finished. The HTML pages are in $(BUILDDIR)/dirhtml."

.PHONY: singlehtml
singlehtml: $(PYTHON)
	@$(VENV_BIN)/sphinx-build -b singlehtml $(ALLSPHINXOPTS) $(BUILDDIR)/singlehtml
	@echo
	@echo "Build finished. The HTML page is in $(BUILDDIR)/singlehtml."

.PHONY: text
text: $(PYTHON)
	@$(VENV_BIN)/sphinx-build -b text $(ALLSPHINXOPTS) $(BUILDDIR)/text
	@echo
	@echo "Build finished. The text files are in $(BUILDDIR)/text."

.PHONY: changes
changes: $(PYTHON)
	@$(VENV_BIN)/sphinx-build -b changes $(ALLSPHINXOPTS) $(BUILDDIR)/changes
	@echo
	@echo "The overview file is in $(BUILDDIR)/changes."

.PHONY: build
build: html  ## Build documentation in HTML format

# /documentation builders

# test
.PHONY: linkcheck
linkcheck: $(PYTHON)  ## Run linkcheck
	@$(VENV_BIN)/sphinx-build -b linkcheck $(ALLSPHINXOPTS) $(BUILDDIR)/linkcheck
	@echo
	@echo "Link check complete; look for any errors in the above output " \
		"or in $(BUILDDIR)/linkcheck/ ."

.PHONY: linkcheckbroken
linkcheckbroken: $(PYTHON)  ## Run linkcheck and show only broken links
	@$(VENV_BIN)/sphinx-build -b linkcheck $(ALLSPHINXOPTS) $(BUILDDIR)/linkcheck | GREP_COLORS='0;31' grep -wi "broken\|redirect" --color=always | GREP_COLORS='0;31' grep -vi "https://github.com/plone/volto/issues/" --color=always && if test $$? = 0; then exit 1; fi || test $$? = 1
	@echo
	@echo "Link check complete; look for any errors in the above output " \
		"or in $(BUILDDIR)/linkcheck/ ."

.PHONY: doctest
doctest: $(PYTHON)  ## Test snippets in the documentation
	@$(VENV_BIN)/sphinx-build -b doctest $(ALLSPHINXOPTS) $(BUILDDIR)/doctest
	@echo "Testing of doctests in the sources finished, look at the " \
	      "results in $(BUILDDIR)/doctest/output.txt."

.PHONY: vale
vale: $(PYTHON)  ## Run Vale style, grammar, and spell checks
	@$(VENV_BIN)/vale sync
	@$(VENV_BIN)/vale --no-wrap $(VALEOPTS) $(VALEFILES)
	@echo "Vale is finished; look for any errors in the above output."
	@echo

.PHONY: test
test: clean vale linkcheckbroken doctest  ## Clean docs build, then run vale, linkcheckbroken, and doctest

.PHONY: all
all: clean vale linkcheckbroken html  ## Clean docs build, then run linkcheckbroken, and build html
# /test

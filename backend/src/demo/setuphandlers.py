"""Import the example content both demo profiles share."""

from pathlib import Path
from plone import api

# attr-defined: plone-stubs ships no stubs for plone.exportimport, so mypy
# cannot see this submodule. The import resolves fine at runtime.
from plone.exportimport import importers  # type: ignore[attr-defined]
from Products.GenericSetup.tool import SetupTool

import logging


logger = logging.getLogger("demo")
EXAMPLE_CONTENT_FOLDER = Path(__file__).parent / "examplecontent"


def create_example_content(portal_setup: SetupTool) -> None:
    """Import the content in the examplecontent folder.

    :param portal_setup: The setup tool that runs the profile.
    """
    portal = api.portal.get()
    importer = importers.get_importer(portal)
    for line in importer.import_site(EXAMPLE_CONTENT_FOLDER):
        logger.info(line)

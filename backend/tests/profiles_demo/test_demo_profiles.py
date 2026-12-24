"""Both demo profiles install, and bring the example content to the site."""

from plone import api
from plone.app.testing import login
from plone.app.testing import SITE_OWNER_NAME

import pytest


@pytest.mark.parametrize("profile", ["volto", "aurora"])
def test_demo_profile_brings_the_example_content(portal_class, profile):
    """Each frontend's profile imports the same example content."""
    # The import of the example content runs as the site owner, as a site
    # creation does.
    login(portal_class.getPhysicalRoot(), SITE_OWNER_NAME)
    setup = api.portal.get_tool("portal_setup")
    setup.runAllImportStepsFromProfile(f"profile-demo:{profile}")

    catalog = api.portal.get_tool("portal_catalog")
    brains = catalog.unrestrictedSearchResults(getId="human-being")
    assert len(brains) == 1

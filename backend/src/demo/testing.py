"""Test layers of the demo project: the add-on, and the demo profiles."""

from plone.app.robotframework.testing import REMOTE_LIBRARY_BUNDLE_FIXTURE
from plone.app.testing import FunctionalTesting
from plone.app.testing import IntegrationTesting
from plone.app.testing import PloneSandboxLayer
from plone.testing.zope import WSGI_SERVER_FIXTURE
from plonegovbr.socialmedia.testing import FIXTURE as ADDON_FIXTURE

import demo


class Layer(PloneSandboxLayer):
    defaultBases = (ADDON_FIXTURE,)

    def setUpZope(self, app, configurationContext):
        """Load the ZCML of the demo project.

        :param app: The Zope application.
        :param configurationContext: The configuration context of the layer.
        """
        self.loadZCML(package=demo)


FIXTURE = Layer()


class AcceptanceLayer(PloneSandboxLayer):
    """The acceptance site: the content types of the Volto demo profile.

    The example content itself is left out: the acceptance tests create the
    content they need, and importing it at layer setup changes the site the
    tests write to.
    """

    defaultBases = (FIXTURE,)

    def setUpZope(self, app, configurationContext):
        """Load the CORS policy of the frontends, so they can read the site.

        :param app: The Zope application.
        :param configurationContext: The configuration context of the layer.
        """
        import plone.volto.cors

        self.loadZCML(package=plone.volto.cors)

    def setUpPloneSite(self, portal):
        """Import the content types of the Volto demo profile.

        :param portal: The Plone site of the layer.
        """
        setup = portal.portal_setup
        setup.runImportStepFromProfile("profile-demo:volto", "typeinfo")


ACCEPTANCE_FIXTURE = AcceptanceLayer()

INTEGRATION_TESTING = IntegrationTesting(
    bases=(FIXTURE,),
    name="Demo.Layer:IntegrationTesting",
)

FUNCTIONAL_TESTING = FunctionalTesting(
    bases=(FIXTURE, WSGI_SERVER_FIXTURE),
    name="Demo.Layer:FunctionalTesting",
)

ACCEPTANCE_TESTING = FunctionalTesting(
    bases=(
        ACCEPTANCE_FIXTURE,
        REMOTE_LIBRARY_BUNDLE_FIXTURE,
        WSGI_SERVER_FIXTURE,
    ),
    name="Demo.Layer:AcceptanceTesting",
)

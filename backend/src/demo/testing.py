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
        FIXTURE,
        REMOTE_LIBRARY_BUNDLE_FIXTURE,
        WSGI_SERVER_FIXTURE,
    ),
    name="Demo.Layer:AcceptanceTesting",
)

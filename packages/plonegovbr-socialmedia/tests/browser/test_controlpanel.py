from plonegovbr.socialmedia.browser.controlpanel import SocialControlPanel
from Products.CMFCore.Expression import createExprContext
from zope.component import queryMultiAdapter


class TestSocialControlPanel:
    def test_configlet_url_resolves(self, portal_class):
        """The configlet opens a view that is registered on the site root."""
        portal = portal_class
        controlpanel = portal.portal_controlpanel
        actions = {a.getAction(portal)["id"]: a for a in controlpanel.listActions()}
        context = createExprContext(portal, portal, portal)
        url = actions["socialmedia"].getAction(context)["url"]

        assert url.endswith("/@@social-controlpanel")
        view = queryMultiAdapter((portal, portal.REQUEST), name="social-controlpanel")
        assert isinstance(view, SocialControlPanel)

    def test_view_redirects_to_site_edit_form(self, portal_class):
        """The view sends the editor to the edit form of the site root."""
        portal = portal_class
        request = portal.REQUEST
        view = queryMultiAdapter((portal, request), name="social-controlpanel")
        view()

        assert request.response.getHeader("Location") == (
            f"{portal.absolute_url()}/@@edit"
        )

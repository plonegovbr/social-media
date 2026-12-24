"""The view the Social Media configlet opens."""

from Products.Five import BrowserView


class SocialControlPanel(BrowserView):
    """Redirect to the edit form of the site, where the settings are."""

    def __call__(self) -> str:
        """Redirect the request to the edit form of the site root.

        :returns: The empty body of the redirect response.
        """
        url = f"{self.context.absolute_url()}/@@edit"
        self.request.response.redirect(url)
        return ""

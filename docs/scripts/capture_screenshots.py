"""Take the screenshots of the documentation, of Volto and of Aurora.

The script creates the content the pictures show on the acceptance backend
(``make -C backend acceptance-backend-start``), then opens each frontend and
saves one PNG per component and frontend in ``docs/docs/_static/screenshots``.

Run it from the root of the repository, with the frontends running::

    .venv/bin/python docs/scripts/capture_screenshots.py

The Volto frontend is read from ``VOLTO_URL`` (default ``http://localhost:3000``),
Aurora from ``AURORA_URL`` (default ``http://localhost:3101``) and the API from
``API_URL`` (default ``http://127.0.0.1:55001/plone``).

A component that a frontend does not render yet is saved as a note, with the
reason, so the side-by-side tables stay complete.
"""

from pathlib import Path
from playwright.sync_api import Page
from playwright.sync_api import sync_playwright

import base64
import json
import os
import time
import urllib.request


API_URL = os.environ.get("API_URL", "http://127.0.0.1:55001/plone")
VOLTO_URL = os.environ.get("VOLTO_URL", "http://localhost:3000")
AURORA_URL = os.environ.get("AURORA_URL", "http://localhost:3101")
OUT = Path(__file__).resolve().parent.parent / "docs" / "_static" / "screenshots"
RUN = str(int(time.time()))
AUTH = "Basic " + base64.b64encode(b"admin:secret").decode()

SITE_LINKS = [
    {
        "id": "x",
        "title": "X",
        "href": [{"@id": "https://x.com/ploneorgbr", "title": "x.com/ploneorgbr"}],
    },
    {
        "id": "facebook",
        "title": "Facebook",
        "href": [{"@id": "https://facebook.com/PloneBr", "title": "facebook.com"}],
    },
]
PERSON_LINKS = [
    {
        "id": "youtube",
        "title": "Plone on YouTube",
        "href": [{"@id": "https://youtube.com/@plone"}],
    },
    {
        "id": "github",
        "title": "Plone on GitHub",
        "href": [{"@id": "https://github.com/plone"}],
    },
]


def api(method, path, body=None):
    """Call the REST API as the administrator.

    :param method: The HTTP method.
    :param path: The path under the API, starting with a slash.
    :param body: The JSON body to send, if any.
    :returns: The status code and the decoded body (empty for no content).
    """
    data = json.dumps(body).encode() if body is not None else None
    request = urllib.request.Request(
        API_URL + path,
        data=data,
        method=method,
        headers={
            "Accept": "application/json",
            "Authorization": AUTH,
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(request) as response:
            raw = response.read()
            return response.status, json.loads(raw) if raw else {}
    except urllib.error.HTTPError as error:
        return error.code, {"error": error.read().decode(errors="replace")[:300]}


def create(path_id, body):
    """Create the content, under an id of this run.

    :param path_id: The id of the content, at the site root.
    :param body: The content's body, with its ``@type``.
    :returns: The path of the content, starting with a slash.
    """
    path_id = f"{path_id}-{RUN}"
    status, _ = api("POST", "/", {"id": path_id, **body})
    if status not in (200, 201):
        raise RuntimeError(f"Could not create {path_id}: {status} {_}")
    api("POST", f"/{path_id}/@workflow/publish", {"transition": "publish"})
    return f"/{path_id}"


def setup_content():
    """Create the site links and the pages the pictures show.

    :returns: The paths of the pages, by name.
    """
    api("PATCH", "", {"social_links": SITE_LINKS})
    follow_us = create(
        "shots-follow-us",
        {
            "@type": "Document",
            "title": "Follow us",
            "blocks": {
                "followus": {
                    "@type": "followUsBlock",
                    "title": "Follow us",
                    "animate": False,
                    "allowedNetworks": [{"id": "facebook"}, {"id": "x"}],
                }
            },
            "blocks_layout": {"items": ["followus"]},
        },
    )
    links = create(
        "shots-social-links",
        {
            "@type": "Document",
            "title": "Social links of a page",
            "social_links": PERSON_LINKS,
        },
    )
    person = create(
        "shots-person",
        {
            "@type": "person",
            "title": "Plone Community",
            "social_links": PERSON_LINKS,
        },
    )
    return {
        "follow_us": follow_us,
        "links": links,
        "person": person,
        "plain": create("shots-page", {"@type": "Document", "title": "A page"}),
    }


def login_volto(page: Page):
    """Sign in to Volto with the administrator's token cookie.

    :param page: The page to sign in on.
    """
    response = page.request.post(
        f"{API_URL}/@login",
        headers={"Accept": "application/json"},
        data={"login": "admin", "password": "secret"},
    )
    token = response.json()["token"]
    page.context.add_cookies(
        [{"name": "auth_token", "value": token, "url": VOLTO_URL}]
    )


def login_aurora(page: Page):
    """Sign in to Aurora with its sign-in form.

    :param page: The page to sign in on.
    """
    page.goto(f"{AURORA_URL}/login")
    page.get_by_label("username").fill("admin")
    page.get_by_label("password").fill("secret")
    # The form submits with JavaScript: give the page a moment to hydrate.
    page.wait_for_timeout(1000)
    page.keyboard.press("Enter")
    try:
        page.wait_for_url(lambda url: "/login" not in url, timeout=10000)
    except Exception:
        page.locator("form button").last.click()
        try:
            page.wait_for_url(lambda url: "/login" not in url, timeout=30000)
        except Exception:
            print("AURORA LOGIN STUCK at", page.url, page.inner_text("body")[:300].replace("\n", " | "))
            raise
    page.wait_for_load_state("networkidle")


def shot(page: Page, name: str, url: str, prepare=None, clip_selector=None):
    """Open a URL and save its screenshot.

    :param page: The page to use.
    :param name: The file name, without the folder and extension.
    :param url: The URL to open.
    :param prepare: A function run on the page after it loads, if any.
    :param clip_selector: A selector to take only that element, if any.
    :returns: The path of the PNG.
    """
    path = OUT / f"{name}.png"
    try:
        page.goto(url, wait_until="networkidle")
        if prepare:
            prepare(page)
        page.wait_for_timeout(500)
        if clip_selector and page.locator(clip_selector).count():
            page.locator(clip_selector).first.screenshot(path=str(path))
        else:
            page.screenshot(path=str(path), full_page=False)
    except Exception as error:  # the frontend does not render the component
        print(f"not captured: {name}: {str(error).splitlines()[0]}")
        return None
    return path


def open_social_media_section(page: Page):
    """Open the Social Media section of the Volto edit form.

    :param page: The edit form.
    """
    title = page.locator(".accordion .title", has_text="Social Media").first
    if title.count():
        if "active" not in (title.get_attribute("class") or ""):
            title.click()
        title.scroll_into_view_if_needed()


def open_aurora_settings(page: Page):
    """Open the Settings sidebar of the Aurora edit form, when it has one.

    :param page: The edit form.
    """
    button = page.get_by_role("button", name="Settings")
    if button.count():
        button.first.click()


def main():
    """Take every screenshot, and write what each frontend shows."""
    OUT.mkdir(parents=True, exist_ok=True)
    paths = setup_content()
    results = {}
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        context = browser.new_context(viewport={"width": 1280, "height": 900})
        volto = context.new_page()
        login_volto(volto)
        results["follow-us-volto"] = shot(
            volto,
            "follow-us-volto",
            f"{VOLTO_URL}{paths['follow_us']}",
            clip_selector=".follow_us",
        )
        results["footer-volto"] = shot(
            volto,
            "footer-volto",
            f"{VOLTO_URL}{paths['plain']}",
            clip_selector="#footer",
        )
        results["social-links-edit-volto"] = shot(
            volto,
            "social-links-edit-volto",
            f"{VOLTO_URL}{paths['links']}/edit",
            prepare=open_social_media_section,
        )
        results["social-links-view-volto"] = shot(
            volto,
            "social-links-view-volto",
            f"{VOLTO_URL}{paths['person']}",
            clip_selector=".social-links.widget",
        )
        results["control-panel-volto"] = shot(
            volto,
            "control-panel-volto",
            f"{VOLTO_URL}/edit",
            prepare=open_social_media_section,
        )
        volto.close()

        # Its own context: the Volto session cookie is shared by localhost ports.
        aurora_context = browser.new_context(viewport={"width": 1280, "height": 900})
        aurora = aurora_context.new_page()
        login_aurora(aurora)
        results["follow-us-aurora"] = shot(
            aurora,
            "follow-us-aurora",
            f"{AURORA_URL}{paths['follow_us']}",
            clip_selector=".follow_us",
        )
        results["footer-aurora"] = shot(
            aurora,
            "footer-aurora",
            f"{AURORA_URL}{paths['plain']}",
            clip_selector="footer",
        )
        results["social-links-edit-aurora"] = shot(
            aurora,
            "social-links-edit-aurora",
            f"{AURORA_URL}/@@edit{paths['links']}",
            prepare=open_aurora_settings,
        )
        results["social-links-view-aurora"] = shot(
            aurora,
            "social-links-view-aurora",
            f"{AURORA_URL}{paths['person']}",
        )
        results["control-panel-aurora"] = shot(
            aurora,
            "control-panel-aurora",
            f"{AURORA_URL}/@@edit",
        )
        aurora.close()
        browser.close()

    # Opening an edit form locks the content until it is saved or cancelled:
    # the script never saves, so it releases the locks it took. Then it removes
    # the pages it made, which would otherwise crowd the site's navigation.
    created = [paths[key] for key in ("follow_us", "links", "person", "plain")]
    for path in [""] + created:
        api("DELETE", f"{path}/@lock")
    for path in created:
        api("DELETE", path)

    for name, path in results.items():
        print(f"{name}: {path}")


if __name__ == "__main__":
    main()

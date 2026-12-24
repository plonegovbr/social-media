# Components side by side

This page shows each component of the social media support as Volto and as Plone Aurora render it. The pictures are taken by `docs/scripts/capture_screenshots.py` on the acceptance site, so they show the same content in both frontends, except where a known gap is marked.

Where a frontend does not render a component yet, its cell says so and gives the reason. These are the known gaps of Plone Aurora 1.0.0-alpha.39 with `@plone/publicui` 1.0.0-alpha.20, `@plone/layout` alpha.28 and `@plone/cmsui` alpha.26.

## Follow Us block

The block shows the networks it allows, in the order of the site's links. Both frontends render it.

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Volto
![The Follow Us block in Volto](/_static/screenshots/follow-us-volto.png)
:::

:::{grid-item-card} Plone Aurora
![The Follow Us block in Plone Aurora](/_static/screenshots/follow-us-aurora.png)
:::
::::

## FollowUs slot and footer

The footer shows the site's links on every page, through the `followUs` slot in Volto and the `footer` slot in Aurora. The Aurora footer is the one `@plone/publicui` renders, which does not render the slot yet: the links are missing there (known gap).

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Volto
![The footer with the site links in Volto](/_static/screenshots/footer-volto.png)
:::

:::{grid-item-card} Plone Aurora
![The footer in Plone Aurora, without the site links](/_static/screenshots/footer-aurora.png)
:::
::::

## Social networks

The networks are the icons the Follow Us block and the footer show. Both frontends draw them from the same catalogue of networks, so the picture of the block above is also the picture of this component.

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Volto
![The social networks in Volto, as icons of the Follow Us block](/_static/screenshots/follow-us-volto.png)
:::

:::{grid-item-card} Plone Aurora
![The social networks in Plone Aurora, as icons of the Follow Us block](/_static/screenshots/follow-us-aurora.png)
:::
::::

## Social links edit widget

The links of a page are edited in a table in the Social Media section of the form.

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Volto
![The social links table in the Social Media section of the Volto form](/_static/screenshots/social-links-edit-volto.png)
:::

:::{grid-item-card} Plone Aurora
![The Aurora edit form, with no social links table](/_static/screenshots/social-links-edit-aurora.png)

Known gap: the Aurora edit form shows no `social_links` table, even after the Settings sidebar is opened.
:::
::::

## Social links view widget

The links of a person, shown as icons on the content view.

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Volto
![The links of a person, as icons, in Volto](/_static/screenshots/social-links-view-volto.png)
:::

:::{grid-item-card} Plone Aurora
![The content view of a person in Plone Aurora, with the links as icons, under the generic field labels](/_static/screenshots/social-links-view-aurora.png)

Aurora shows the links as icons, but in its generic content view: the field labels, such as `Profiles:`, are the raw ones, and the Social Media block has no layout of its own yet.
:::
::::

## Content metadata tags

The social media tags of a page, in the head of the HTML. They are not visible on the page, so they are compared as text. The values come from the server-rendered HTML of the same person page.

| Tag | Volto | Plone Aurora |
| --- | --- | --- |
| `og:title` | Plone Community | Plone Community |
| `og:url` | the page's URL | the page's URL |
| `og:article:publisher` | PloneBr | PloneBr |
| `twitter:site` | @ploneorgbr | @ploneorgbr |
| `twitter:card` | `summary_large_image` | `summary` |
| `og:site_name` | not set | Plone site |

The `twitter:card` values differ on purpose for now: Volto sends the large card, Aurora the summary card.

## Control panel

The site's social media settings: the Share social data option, the Facebook app ID, and the site's links. In Volto they are in the Social Media section of the site's edit form.

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Volto
![The site's Social Media settings in the Volto edit form](/_static/screenshots/control-panel-volto.png)
:::

:::{grid-item-card} Plone Aurora
![The Aurora edit form of the site, with an empty sidebar](/_static/screenshots/control-panel-aurora.png)

Known gap: the Aurora sidebar shows none of the site's social media settings.
:::
::::

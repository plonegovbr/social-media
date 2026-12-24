import type { ConfigType } from '@plone/registry';
import { networkChoices, socialMediaSchema } from '@plonegovbr/social-media';
import { SocialLinksWidget } from '../components/Widgets/OrderedObjectListWidget/OrderedObjectListWidget';
import { SocialLinksViewWidget } from '../components/Widgets/SocialLinksViewWidget/SocialLinksViewWidget';

/**
 * The widgets of the add-on.
 *
 * `social_media_object_list` is the widget `plonegovbr.socialmedia` asks for
 * on its `social_links` field, with the `socialMedia` schema name. The same
 * name has a view widget, which renders the field on a content page.
 */
export default function install(config: ConfigType) {
  // The item schema of a social link, for a backend that names it.
  config.registerUtility({
    name: 'socialMedia',
    type: 'schema',
    method: () =>
      socialMediaSchema(
        {
          item: 'Link',
          addLink: 'Add link',
          network: 'Network',
          title: 'Title',
          titleDescription: 'Shown instead of the network name when filled in.',
          target: 'Link',
        },
        networkChoices(),
      ),
  });

  // Edit widget
  config.registerWidget({
    key: 'widget',
    definition: { social_media_object_list: SocialLinksWidget },
  });

  // View widget, for the field on a content page
  const views = config.widgets.views;
  views.widget = {
    ...views.widget,
    social_media_object_list: SocialLinksViewWidget,
  } as typeof views.widget;

  return config;
}

/**
 * The settings of the site, for the page.
 *
 * Plone Aurora's expanders name plone.restapi components only, and the
 * `inherit` expansion needs the behavior's name in its query string. So this
 * add-on asks the `@inherit` endpoint for the settings behavior itself, once
 * per request, and stores the answer in the page's `@components.inherit`, the
 * shape Volto's expansion gives. Everything that reads the settings then reads
 * them the same way in both frontends.
 * @module config/rootContent
 */
import { apiRequest, type PloneClientConfig } from '@plone/client';
import type { ConfigType } from '@plone/registry';
import type { Content } from '@plone/types';
import { inheritedData, SETTINGS_BEHAVIOR } from '@plonegovbr/social-media';

/** What the root loader gives the sub-request of a page. */
export interface RootContentArgs {
  cli: { config: PloneClientConfig };
  content: Content;
  path: string;
}

/**
 * Adds the settings the page inherits to its content, unless it has them.
 *
 * @param args The request's client, the page's content and its path.
 */
export async function loadInheritedSettings({
  cli,
  content,
  path,
}: RootContentArgs): Promise<void> {
  if (inheritedData(content, SETTINGS_BEHAVIOR)) {
    return;
  }
  const base = path.replace(/\/+$/, '');
  const response = await apiRequest('GET', `${base}/@inherit`, {
    config: cli.config,
    params: { 'expand.inherit.behaviors': SETTINGS_BEHAVIOR },
  });
  const inherited = (response.data as Record<string, unknown> | undefined)?.[
    SETTINGS_BEHAVIOR
  ];
  if (!inherited) {
    return;
  }
  const components = (content['@components'] ?? {}) as Record<string, unknown>;
  const current = (components.inherit ?? {}) as Record<string, unknown>;
  content['@components'] = {
    ...components,
    inherit: { ...current, [SETTINGS_BEHAVIOR]: inherited },
  } as unknown as Content['@components'];
}

export default function install(config: ConfigType) {
  config.registerUtility({
    name: 'socialMediaSettings',
    type: 'rootContentSubRequest',
    method: async (args: RootContentArgs) => {
      try {
        await loadInheritedSettings(args);
      } catch {
        // The page still shows: without the settings of the site, its links
        // come from the project's configuration.
      }
    },
  });
  return config;
}

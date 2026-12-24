import type { ConfigType } from '@plone/registry';
import installBlocks from './config/blocks';
import installContentMetaTags from './config/contentMetaTags';
import installNetworks from './config/networks';
import installRootContent from './config/rootContent';
import installSlots from './config/slots';
import installWidgets from './config/widgets';

/**
 * The social media add-on for Plone Aurora: the Follow Us block, the footer
 * and the `followUs` slot, the networks and their icons, the social links
 * edit and view widgets, and the social media tags of a page. Its data is the
 * same as in `@plonegovbr/volto-social-media`, so the content of a Volto site
 * shows as it is.
 */
export default function install(config: ConfigType) {
  installNetworks(config);
  installBlocks(config);
  installSlots(config);
  installWidgets(config);
  installRootContent(config);
  installContentMetaTags(config);

  return config;
}

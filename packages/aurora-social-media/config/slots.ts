import type { ConfigType } from '@plone/registry';
import { FollowUs } from '../components/slots/FollowUs';

/** The `followUs` slot: the site's social links, for the theme to place. */
export default function install(config: ConfigType) {
  config.registerSlotComponent({
    name: 'FollowUs',
    slot: 'followUs',
    component: FollowUs,
  });
  return config;
}

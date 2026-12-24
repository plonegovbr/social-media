import type { ConfigType } from '@plone/registry';
import { FollowUs } from '../components/slots/FollowUs';

/**
 * The Follow Us links, in the `footer` slot that publicui renders under the
 * page. A theme that places them elsewhere can register them in its own slot.
 */
export default function install(config: ConfigType) {
  config.registerSlotComponent({
    name: 'FollowUs',
    slot: 'footer',
    component: FollowUs,
  });
  return config;
}

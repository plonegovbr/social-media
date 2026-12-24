import type { BlockEditProps } from '@plone/types';
import { defineMessages } from 'react-intl';
import type { IntlShape } from 'react-intl';
import {
  networkChoices,
  socialMediaSchema as coreSocialMediaSchema,
} from '@plonegovbr/social-media';

const messages = defineMessages({
  network: {
    id: 'Network',
    defaultMessage: 'Network',
  },
  title: {
    id: 'Title',
    defaultMessage: 'Title',
  },
  titleDescription: {
    id: "Leave empty to use the network's name.",
    defaultMessage: "Leave empty to use the network's name.",
  },
  item: {
    id: 'Link',
    defaultMessage: 'Link',
  },
  addLink: {
    id: 'Add social media profile',
    defaultMessage: 'Add link',
  },
  Target: {
    id: 'Target',
    defaultMessage: 'Target',
  },
  openLinkInNewTab: {
    id: 'Open in a new tab',
    defaultMessage: 'Open in a new tab',
  },
});

/**
 * One social link, as the `social_media_object_list` widget edits it.
 *
 * The network is picked from the `socialNetwork` utilities. The title may be
 * left empty: the widget stores the network's name in its place.
 *
 * @param props The edit props of the field.
 * @param intl The intl of the page, which translates the labels.
 * @returns The schema the widget takes.
 */
export function socialMediaSchema({
  props,
  intl,
}: {
  props: BlockEditProps;
  intl: IntlShape;
}) {
  return coreSocialMediaSchema(
    {
      item: intl.formatMessage(messages.item),
      addLink: intl.formatMessage(messages.addLink),
      network: intl.formatMessage(messages.network),
      title: intl.formatMessage(messages.title),
      titleDescription: intl.formatMessage(messages.titleDescription),
      target: intl.formatMessage(messages.Target),
    },
    networkChoices(),
  );
}

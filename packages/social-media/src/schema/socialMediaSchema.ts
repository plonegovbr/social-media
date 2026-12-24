/**
 * The schema of one social link, as the `social_media_object_list` widget
 * edits it. Framework-free: a frontend passes its translated labels and the
 * network choices.
 * @module schema/socialMediaSchema
 */

/** The labels of the schema, translated by the frontend. */
export interface SocialMediaLabels {
  /** The title of the item, and the name of the field of the networks. */
  item: string;
  /** The label of the button that adds a link. */
  addLink: string;
  /** The label of the network select. */
  network: string;
  /** The label of the title field. */
  title: string;
  /** The description of the title field. */
  titleDescription: string;
  /** The label of the link (target) field. */
  target: string;
}

/**
 * The schema of a social link.
 *
 * The network is picked from `choices`. The title may be left empty: the
 * widget stores the network's name in its place.
 *
 * @param labels The translated labels.
 * @param choices The networks, as `[token, title]` pairs.
 * @returns The schema the widget takes.
 */
export function socialMediaSchema(
  labels: SocialMediaLabels,
  choices: [string, string][],
) {
  return {
    title: labels.item,
    addMessage: labels.addLink,
    fieldsets: [
      {
        id: 'default',
        title: 'Default',
        fields: ['id', 'title', 'href'],
      },
    ],

    properties: {
      id: {
        title: labels.network,
        widget: 'select',
        choices,
        noValueOption: false,
      },
      title: {
        title: labels.title,
        description: labels.titleDescription,
      },
      href: {
        title: labels.target,
        widget: 'object_browser',
        mode: 'link',
        selectedItemAttrs: ['Title', 'Description', '@type'],
        allowExternals: true,
      },
    },
    required: ['id', 'href'],
  };
}

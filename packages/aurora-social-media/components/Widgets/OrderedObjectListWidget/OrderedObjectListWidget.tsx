/**
 * An ordered list of objects, edited as a table.
 *
 * The value is a JSON list of objects an item schema describes. Every entry is
 * given an `@id`, which the rows drag by and which Volto's `object_list` writes
 * too, so a value edited here stays one either frontend can edit.
 *
 * The social links widget, registered as `social_media_object_list`, is this
 * widget with the `socialMedia` item schema, the networks as icons, and the
 * same columns as Volto's.
 * @module components/Widgets/OrderedObjectListWidget
 */
import { useTranslation } from 'react-i18next';
import type { FormWidgetProps } from '@plone/types';
import {
  networkChoices,
  networkTitle,
  socialMediaSchema,
  withRowIds,
  type ItemSchema,
  type Row,
} from '@plonegovbr/social-media';
import { getNetwork } from '../../../helpers/networks';
import { SocialNetworkIcon } from '../../SocialNetworkIcon/SocialNetworkIcon';
import {
  OrderedListTable,
  type CellRenderer,
} from '../OrderedListTable/OrderedListTable';

export type OrderedObjectListWidgetProps = FormWidgetProps<Row[]> & {
  /** The item schema: what an entry is. */
  itemSchema: ItemSchema;
  /** The item schema's fields shown as columns, in order. */
  columns?: string[];
  /** How a column's cells render, by field name. Other columns show text. */
  cells?: Record<string, CellRenderer>;
  /** Completes the entries before they are stored, given the item schema. */
  prepareRows?: (rows: Row[], schema: ItemSchema) => Row[];
};

/**
 * The item schema's fields, every one when no columns are asked for.
 *
 * @param schema The item schema.
 * @param columns The field names asked for, if any.
 * @returns Those names, or every field of the schema.
 */
export function columnsOf(schema: ItemSchema, columns?: string[]): string[] {
  return columns?.length
    ? columns
    : schema.fieldsets.flatMap((fieldset) => fieldset.fields);
}

export function OrderedObjectListWidget({
  name,
  label,
  value,
  onChange,
  disabled,
  readOnly,
  itemSchema,
  columns,
  cells,
  prepareRows,
}: OrderedObjectListWidgetProps) {
  const rows = Array.isArray(value) ? value : [];
  return (
    <div data-field={name}>
      <OrderedListTable
        title={label}
        isDisabled={Boolean(disabled || readOnly)}
        rows={rows}
        schema={itemSchema}
        columns={columnsOf(itemSchema, columns)}
        cells={cells}
        onChangeRows={(next) => {
          const entries = prepareRows ? prepareRows(next, itemSchema) : next;
          onChange(withRowIds(entries));
        }}
      />
    </div>
  );
}

/** The columns of a social link: its network, and its title. */
export const SOCIAL_LINK_COLUMNS = ['id', 'title'];

/**
 * A link's network, as its row shows it: the network's icon, named with the
 * network's title. A network no utility is registered for shows its token.
 */
export const NetworkCell: CellRenderer = (value) => {
  if (typeof value !== 'string' || !value) {
    return '';
  }
  const network = getNetwork(value);
  if (!network) {
    return value;
  }
  return (
    <SocialNetworkIcon id={network.id} title={network.title} size="24px" />
  );
};

/** The columns a social link renders with more than text. */
export const SOCIAL_LINK_CELLS: Record<string, CellRenderer> = {
  id: NetworkCell,
};

/**
 * The entries, each titled: an entry whose title is empty is given its
 * network's title, as Volto's widget does.
 *
 * @param rows The entries.
 * @param schema The item schema.
 * @returns The entries, unchanged when the schema has no `title` field.
 */
export function withNetworkTitles(rows: Row[], schema: ItemSchema): Row[] {
  if (!schema.properties.title) {
    return rows;
  }
  return rows.map((row) => {
    const title = typeof row.title === 'string' ? row.title.trim() : '';
    return title || typeof row.id !== 'string' || !row.id
      ? row
      : { ...row, title: networkTitle(row.id) };
  });
}

/** The social links' item schema, with the translated labels. */
export function useSocialLinkSchema(): ItemSchema {
  const { t } = useTranslation();
  return socialMediaSchema(
    {
      item: t('social-links-item', { defaultValue: 'Link' }),
      addLink: t('social-links-add', { defaultValue: 'Add link' }),
      network: t('social-links-network', { defaultValue: 'Network' }),
      title: t('social-links-title', { defaultValue: 'Title' }),
      titleDescription: t('social-links-title-help', {
        defaultValue: 'Shown instead of the network name when filled in.',
      }),
      target: t('social-links-target', { defaultValue: 'Link' }),
    },
    networkChoices(),
  ) as ItemSchema;
}

/**
 * The social links widget: the `social_media_object_list` edit widget of the
 * `social_links` field. A link is recognised by its network and its title, so
 * those are the columns, the network shown by its icon. A link saved without a
 * title is given its network's.
 */
export function SocialLinksWidget(props: FormWidgetProps<Row[]>) {
  const itemSchema = useSocialLinkSchema();
  return (
    <OrderedObjectListWidget
      {...props}
      itemSchema={itemSchema}
      columns={SOCIAL_LINK_COLUMNS}
      cells={SOCIAL_LINK_CELLS}
      prepareRows={withNetworkTitles}
    />
  );
}

export default OrderedObjectListWidget;

/**
 * The dialog that edits one entry of an ordered list: a field for each
 * property of the item schema, as the schema describes it.
 * @module components/Widgets/OrderedListTable/EntryDialog
 */
import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Button,
  Dialog,
  Heading,
  Modal,
  Select,
  SelectItem,
  TextField,
} from '@plone/quanta';
import type { ItemSchema, Row } from '@plonegovbr/social-media';

/** The value a field of the dialog edits, by the field's name. */
type Form = Record<string, string>;

export interface EntryDialogProps {
  /** The dialog's heading, which names the action. */
  title: string;
  /** What an entry is. */
  schema: ItemSchema;
  /** The entry being edited. Empty for a new one. */
  row: Row;
  /** An objection from the list, such as a duplicate. */
  objection?: string;
  onSubmit: (row: Row) => void;
  onCancel: () => void;
}

/** A link's target, which the dialog edits as its address. */
function isTarget(property: { widget?: unknown } | undefined) {
  return property?.widget === 'object_browser';
}

/** The entry as the fields show it. */
export function toForm(schema: ItemSchema, row: Row): Form {
  return Object.fromEntries(
    Object.keys(schema.properties).map((name) => {
      const value = row[name];
      if (isTarget(schema.properties[name])) {
        const target = Array.isArray(value) ? value[0] : undefined;
        return [name, String(target?.['@id'] ?? '')];
      }
      return [name, value === undefined || value === null ? '' : String(value)];
    }),
  );
}

/**
 * The entry the fields hold, in the shape the content stores: a target is a
 * list of one `{ '@id', title }`, as the object browser stores it.
 */
export function fromForm(schema: ItemSchema, form: Form, previous: Row): Row {
  const row: Row = { ...previous };
  for (const name of Object.keys(schema.properties)) {
    const value = form[name] ?? '';
    if (isTarget(schema.properties[name])) {
      const before = Array.isArray(previous[name])
        ? (previous[name] as { '@id'?: string; title?: string }[])[0]
        : undefined;
      row[name] = value
        ? [
            {
              '@id': value,
              title:
                before?.['@id'] === value && before.title
                  ? before.title
                  : value,
            },
          ]
        : [];
    } else {
      row[name] = value;
    }
  }
  return row;
}

export function EntryDialog({
  title,
  schema,
  row,
  objection,
  onSubmit,
  onCancel,
}: EntryDialogProps) {
  const { t } = useTranslation();
  const [form, setForm] = useState<Form>(() => toForm(schema, row));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fields = schema.fieldsets.flatMap((fieldset) => fieldset.fields);
  const names = fields.length
    ? fields.filter((name) => name in schema.properties)
    : Object.keys(schema.properties);
  const required = new Set(schema.required ?? []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    // The dialog is in a portal, and React passes its events to the content
    // form it sits in: this submit stays here.
    event.preventDefault();
    event.stopPropagation();
    const missing = Object.fromEntries(
      names
        .filter((name) => required.has(name) && !form[name]?.trim())
        .map((name) => [
          name,
          t('ordered-list-required', { defaultValue: 'Required' }),
        ]),
    );
    setErrors(missing);
    if (Object.keys(missing).length === 0) {
      onSubmit(fromForm(schema, form, row));
    }
  };

  return (
    <Modal
      isOpen
      isDismissable
      onOpenChange={(isOpen) => {
        if (!isOpen) onCancel();
      }}
    >
      <Dialog role="dialog" className="w-full max-w-lg">
        <Heading slot="title" className="text-lg font-medium">
          {title}
        </Heading>
        <form className="mt-4 flex flex-col gap-4" onSubmit={submit} noValidate>
          {names.map((name) => {
            const property = schema.properties[name] ?? {};
            const label = String(property.title ?? name);
            const common = {
              label,
              description: property.description as string | undefined,
              isRequired: required.has(name),
              errorMessage: errors[name],
              isInvalid: Boolean(errors[name]),
            };
            if (Array.isArray(property.choices)) {
              const choices = property.choices as [string, string][];
              return (
                <Select
                  key={name}
                  {...common}
                  aria-label={label}
                  items={choices.map(([value, text]) => ({
                    value,
                    label: text,
                  }))}
                  value={form[name] || null}
                  onChange={(value: unknown) =>
                    setForm({ ...form, [name]: String(value ?? '') })
                  }
                >
                  {(item: { value: string; label: string }) => (
                    <SelectItem id={item.value}>{item.label}</SelectItem>
                  )}
                </Select>
              );
            }
            return (
              <TextField
                key={name}
                {...common}
                type={isTarget(property) ? 'url' : 'text'}
                value={form[name] ?? ''}
                onChange={(value) => setForm({ ...form, [name]: value })}
              />
            );
          })}
          {objection && (
            <p role="alert" className="text-quanta-candy">
              {objection}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="neutral" onPress={onCancel}>
              {t('ordered-list-cancel', { defaultValue: 'Cancel' })}
            </Button>
            <Button type="submit" variant="primary">
              {t('ordered-list-save', { defaultValue: 'Save' })}
            </Button>
          </div>
        </form>
      </Dialog>
    </Modal>
  );
}

export default EntryDialog;

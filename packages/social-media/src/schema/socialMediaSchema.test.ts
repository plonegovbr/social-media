import { describe, expect, it } from 'vitest';

import { socialMediaSchema } from './socialMediaSchema';

const labels = {
  item: 'Link',
  addLink: 'Add link',
  network: 'Network',
  title: 'Title',
  titleDescription: "Leave empty to use the network's name.",
  target: 'Target',
};

describe('socialMediaSchema', () => {
  it('uses the labels and the choices it is given', () => {
    const choices: [string, string][] = [['github', 'GitHub']];
    const schema = socialMediaSchema(labels, choices);

    expect(schema.title).toBe('Link');
    expect(schema.addMessage).toBe('Add link');
    expect(schema.properties.id.title).toBe('Network');
    expect(schema.properties.id.choices).toBe(choices);
    expect(schema.properties.href.title).toBe('Target');
  });

  it('requires the network and the target, not the title', () => {
    const schema = socialMediaSchema(labels, []);

    expect(schema.required).toEqual(['id', 'href']);
    expect(schema.fieldsets[0].fields).toEqual(['id', 'title', 'href']);
  });
});

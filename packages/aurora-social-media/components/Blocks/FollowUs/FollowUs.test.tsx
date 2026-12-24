import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import type { Content } from '@plone/types';
import { SETTINGS_BEHAVIOR } from '@plonegovbr/social-media';
import type { FollowUsBlockData } from '../../../types';
import { FollowUsEdit } from './FollowUsEdit';
import { FollowUsView } from './FollowUsView';
import { followUsSchema, linksOfBlock, networkChoicesOf } from './schema';

const PAGE = {
  '@id': 'http://localhost:8080/Plone/news',
  '@components': {
    inherit: {
      [SETTINGS_BEHAVIOR]: {
        from: { '@id': 'http://localhost:8080/Plone', title: 'My site' },
        data: {
          share_social_data: true,
          social_links: [
            {
              '@id': 'x-1',
              id: 'x',
              title: 'X',
              href: [{ '@id': 'https://x.com/ploneorgbr' }],
            },
            {
              '@id': 'fb-1',
              id: 'facebook',
              title: 'Facebook',
              href: [{ '@id': 'https://facebook.com/PloneBr' }],
            },
            {
              '@id': 'yt-1',
              id: 'youtube',
              title: 'YouTube',
              href: [{ '@id': 'https://youtube.com/@plone' }],
            },
          ],
        },
      },
    },
  },
} as unknown as Content;

const DATA: FollowUsBlockData = {
  '@type': 'followUsBlock',
  title: 'Follow us',
  animate: false,
  allowedNetworks: [{ id: 'youtube' }, { id: 'x' }],
};

describe('FollowUsView', () => {
  it('shows the headline and the networks asked for, in the order asked for', () => {
    render(<FollowUsView data={DATA} properties={PAGE} />);
    expect(screen.getByRole('heading', { name: 'Follow us' })).toBeVisible();
    const names = screen
      .getAllByRole('link')
      .map((link) =>
        link.querySelector('[role="img"]')?.getAttribute('aria-label'),
      );
    expect(names).toEqual(['YouTube', 'X']);
  });

  it('shows every link of the site when the block asks for none', () => {
    render(
      <FollowUsView data={{ '@type': 'followUsBlock' }} properties={PAGE} />,
    );
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it('prefers the links the page has itself', () => {
    const own = {
      '@id': 'http://localhost:8080/Plone/news',
      social_links: [
        {
          '@id': 'gh',
          id: 'github',
          href: [{ '@id': 'https://github.com/plone' }],
        },
      ],
    } as unknown as Content;
    render(
      <FollowUsView data={{ '@type': 'followUsBlock' }} properties={own} />,
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeVisible();
    expect(screen.queryByRole('link', { name: 'X' })).toBeNull();
  });

  it('aligns the icons as the block says', () => {
    const { container } = render(
      <FollowUsView
        data={{ ...DATA, styles: { 'align:noprefix': 'right' } }}
        properties={PAGE}
      />,
    );
    expect(container.querySelector('.justify-end')).not.toBeNull();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <FollowUsView data={DATA} properties={PAGE} />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});

describe('FollowUsEdit', () => {
  it('shows the block as it will be published', () => {
    render(<FollowUsEdit data={DATA} properties={PAGE} />);
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByText(/Add the social links/)).toBeNull();
  });

  it('says what to do when there are no links to show', () => {
    render(<FollowUsEdit data={{ '@type': 'followUsBlock' }} />);
    expect(screen.getByText(/Add the social links/)).toBeVisible();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <FollowUsEdit data={DATA} properties={PAGE} />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});

describe('followUsSchema', () => {
  it('has the fields of the Volto block, in its fieldsets', () => {
    const schema = followUsSchema({}) as unknown as {
      fieldsets: { fields: string[] }[];
      properties: Record<string, { widget?: string }>;
    };
    expect(Object.keys(schema.properties)).toEqual([
      'title',
      'animate',
      'allowedNetworks',
      'align:noprefix',
    ]);
    expect(schema.properties.allowedNetworks.widget).toBe(
      'social_media_object_list',
    );
    expect(schema.fieldsets[1].fields).toEqual(['allowedNetworks']);
  });

  it('offers the networks of the page as the choices', () => {
    const schema = followUsSchema({
      props: { properties: PAGE } as never,
    }) as unknown as {
      properties: {
        allowedNetworks: {
          schema: { properties: { id: { choices: [string, string][] } } };
        };
      };
    };
    expect(
      schema.properties.allowedNetworks.schema.properties.id.choices,
    ).toEqual([
      ['x', 'X'],
      ['facebook', 'Facebook'],
      ['youtube', 'YouTube'],
    ]);
  });

  it('offers every network when the page has no links', () => {
    expect(networkChoicesOf([])).toHaveLength(25);
  });

  it('reads the links of the block from its page', () => {
    expect(linksOfBlock({ properties: PAGE } as never)).toHaveLength(3);
    expect(linksOfBlock(undefined)).toEqual([]);
  });
});

import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import type { Content } from '@plone/types';
import { SETTINGS_BEHAVIOR } from '@plonegovbr/social-media';
import { useNetworks } from './useNetworks';
import { useSocialMedia } from './useSocialMedia';

const PAGE = {
  '@id': 'http://localhost:8080/Plone/news',
  '@components': {
    inherit: {
      [SETTINGS_BEHAVIOR]: {
        from: {},
        data: {
          share_social_data: false,
          social_links: [
            {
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

function Probe() {
  const links = useNetworks();
  const settings = useSocialMedia();
  return (
    <div>
      <span>links:{links.map((link) => link.id).join(',')}</span>
      <span>share:{String(settings.share_social_data)}</span>
    </div>
  );
}

describe('useNetworks and useSocialMedia', () => {
  it('reads the settings the route root serves, with its content', async () => {
    const router = createMemoryRouter(
      [
        {
          id: 'root',
          path: '/',
          loader: () => ({
            content: PAGE,
            site: {},
            locale: 'en',
            isAuthenticated: false,
          }),
          Component: Probe,
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);
    expect(await screen.findByText('links:youtube')).toBeInTheDocument();
    expect(screen.getByText('share:false')).toBeInTheDocument();
  });

  it('shows the defaults outside a router, with no links', () => {
    render(<Probe />);
    expect(screen.getByText('links:')).toBeInTheDocument();
    expect(screen.getByText('share:true')).toBeInTheDocument();
  });
});

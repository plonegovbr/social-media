import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '@plone/client';
import type { Content } from '@plone/types';
import { SETTINGS_BEHAVIOR } from '@plonegovbr/social-media';
import { loadInheritedSettings, type RootContentArgs } from './rootContent';

vi.mock('@plone/client', () => ({ apiRequest: vi.fn() }));

const SETTINGS = {
  from: { '@id': 'http://localhost:8080/Plone', title: 'My site' },
  data: {
    share_social_data: true,
    facebook_app_id: '',
    facebook_username: 'PloneBr',
    x_username: 'ploneorgbr',
    social_links: [
      {
        '@id': 'x-1',
        id: 'x',
        title: 'X',
        href: [{ '@id': 'https://x.com/ploneorgbr' }],
      },
    ],
  },
};

const CLIENT = { config: { apiPath: 'http://localhost:8080/Plone' } };
const CLI = CLIENT as unknown as RootContentArgs['cli'];

describe('loadInheritedSettings', () => {
  beforeEach(() => {
    vi.mocked(apiRequest).mockReset();
  });

  it('asks the @inherit endpoint for the settings behavior of the page', async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      status: 200,
      statusText: 'OK',
      headers: {},
      data: { '@id': 'x/@inherit', [SETTINGS_BEHAVIOR]: SETTINGS },
    });
    const content = { '@id': 'http://localhost:8080/Plone/news' } as Content;
    await loadInheritedSettings({ cli: CLI, content, path: '/news' });
    expect(apiRequest).toHaveBeenCalledWith('GET', '/news/@inherit', {
      config: CLIENT.config,
      params: { 'expand.inherit.behaviors': SETTINGS_BEHAVIOR },
    });
  });

  it('stores the settings where Volto expansions keep them', async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      status: 200,
      statusText: 'OK',
      headers: {},
      data: { [SETTINGS_BEHAVIOR]: SETTINGS },
    });
    const content = { '@id': 'http://localhost:8080/Plone/news' } as Content;
    await loadInheritedSettings({ cli: CLI, content, path: '/news/' });
    expect(content['@components']).toEqual({
      inherit: { [SETTINGS_BEHAVIOR]: SETTINGS },
    });
  });

  it('asks for the root of the site without a double slash', async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      status: 200,
      statusText: 'OK',
      headers: {},
      data: { [SETTINGS_BEHAVIOR]: SETTINGS },
    });
    await loadInheritedSettings({
      cli: CLI,
      content: { '@id': 'http://localhost:8080/Plone' } as Content,
      path: '/',
    });
    expect(apiRequest).toHaveBeenCalledWith(
      'GET',
      '/@inherit',
      expect.anything(),
    );
  });

  it('does not ask again when the content already has the settings', async () => {
    const content = {
      '@id': 'http://localhost:8080/Plone/news',
      '@components': { inherit: { [SETTINGS_BEHAVIOR]: SETTINGS } },
    } as unknown as Content;
    await loadInheritedSettings({ cli: CLI, content, path: '/news' });
    expect(apiRequest).not.toHaveBeenCalled();
  });

  it('leaves the content as it is when the site serves no settings', async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      status: 200,
      statusText: 'OK',
      headers: {},
      data: { '@id': 'x/@inherit' },
    });
    const content = { '@id': 'http://localhost:8080/Plone/news' } as Content;
    await loadInheritedSettings({ cli: CLI, content, path: '/news' });
    expect(content['@components']).toBeUndefined();
  });
});

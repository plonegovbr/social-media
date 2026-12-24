import { describe, expect, it } from 'vitest';
import type { SocialLink } from '../types';
import { linkHref, ownLinks, socialLinksOf, visibleLinks } from './links';

const X: SocialLink = {
  '@id': 'x-1',
  id: 'x',
  title: 'X',
  href: [{ '@id': 'https://x.com/ploneorgbr', title: 'x.com/ploneorgbr' }],
};
const FACEBOOK: SocialLink = {
  '@id': 'fb-1',
  id: 'facebook',
  title: 'Facebook',
  href: [{ '@id': 'https://facebook.com/PloneBr' }],
};

describe('visibleLinks', () => {
  it('keeps every link, in its own order, when no network is asked for', () => {
    expect(visibleLinks([FACEBOOK, X])).toEqual([FACEBOOK, X]);
  });

  it('keeps the asked networks, in the order asked for', () => {
    expect(
      visibleLinks([FACEBOOK, X], [{ id: 'x' }, { id: 'facebook' }]),
    ).toEqual([X, FACEBOOK]);
  });

  it('leaves out a network the site has no link to', () => {
    expect(visibleLinks([X], [{ id: 'youtube' }, { id: 'x' }])).toEqual([X]);
  });
});

describe('linkHref', () => {
  it('is the target of the link', () => {
    expect(linkHref(X)).toBe('https://x.com/ploneorgbr');
  });

  it('is undefined for a link without a target', () => {
    expect(linkHref({ id: 'x', href: [] })).toBeUndefined();
    expect(linkHref({ id: 'x' })).toBeUndefined();
  });
});

describe('ownLinks', () => {
  it('reads the links the page has itself', () => {
    expect(
      ownLinks({ '@id': 'http://x/page', social_links: [X] } as never),
    ).toEqual([X]);
  });

  it('is undefined when the page has none', () => {
    expect(ownLinks({ '@id': 'http://x/page' } as never)).toBeUndefined();
    expect(ownLinks(undefined)).toBeUndefined();
  });
});

describe('socialLinksOf', () => {
  const fallback = [FACEBOOK];

  it('prefers the page own links, while it is being edited', () => {
    expect(socialLinksOf([X], [FACEBOOK], fallback)).toEqual([X]);
  });

  it('else takes the links the site serves', () => {
    expect(socialLinksOf(undefined, [X], fallback)).toEqual([X]);
  });

  it('falls back to the configuration when the site has none', () => {
    expect(socialLinksOf(undefined, [], fallback)).toEqual(fallback);
    expect(socialLinksOf([], undefined, fallback)).toEqual(fallback);
  });

  it('is empty when there is no configuration either', () => {
    expect(socialLinksOf(undefined, undefined)).toEqual([]);
  });
});

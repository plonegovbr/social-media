/**
 * The social links a page shows, and where each one goes.
 * @module helpers/links
 */
import type { Content } from '@plone/types';
import type { AllowedNetwork, SocialLink } from '../types';

/**
 * The links the page has itself, while it carries its own `social_links`.
 *
 * @param content The page's content, or nothing.
 * @returns The links, or `undefined` when the page has none of its own.
 */
export function ownLinks(content?: Content | null): SocialLink[] | undefined {
  return (content as { social_links?: SocialLink[] } | null | undefined)
    ?.social_links;
}

/**
 * The links to show, in the order the Follow Us block asks for them.
 *
 * @param links The site's links.
 * @param allowed The networks to keep, in the order to show them. Empty keeps
 *   every link, in its own order.
 * @returns The links, without the networks that the site has no link to.
 */
export function visibleLinks(
  links: SocialLink[],
  allowed: AllowedNetwork[] = [],
): SocialLink[] {
  if (allowed.length === 0) {
    return links;
  }
  const byNetwork = new Map(links.map((link) => [link.id, link]));
  return allowed
    .map((network) => byNetwork.get(network.id))
    .filter((link): link is SocialLink => link !== undefined);
}

/**
 * The address a link goes to: the `@id` of its target.
 *
 * @param link The link.
 * @returns The address, or `undefined` for a link without a target, which is
 *   not shown.
 */
export function linkHref(link: SocialLink): string | undefined {
  return link.href?.[0]?.['@id'] || undefined;
}

/**
 * The links of a page: the page's own `social_links` while it is being
 * edited, else the ones the closest site or subsite serves, or, when there
 * are none, the ones of the project's configuration.
 *
 * @param live The links of the page, if it has its own.
 * @param inherited The links served through the `inherit` expansion.
 * @param fallback The links of `config.settings.socialNetworks`.
 * @returns The links.
 */
export function socialLinksOf(
  live: SocialLink[] | undefined,
  inherited: SocialLink[] | undefined,
  fallback: SocialLink[] = [],
): SocialLink[] {
  const backend = live ?? inherited ?? [];
  return backend.length > 0 ? backend : fallback;
}

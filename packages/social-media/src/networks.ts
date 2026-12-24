/**
 * The networks a social link can point to, as data: the same list for every
 * frontend. Each frontend adds the icon of every network it shows.
 * @module networks
 */
import type { SocialNetworkInfo } from './types';

/** Every network, by its token. Titles are the names an editor sees. */
export const NETWORKS: readonly SocialNetworkInfo[] = [
  { id: 'bluesky', title: 'BlueSky' },
  { id: 'discord', title: 'Discord' },
  { id: 'docker', title: 'Docker' },
  { id: 'facebook', title: 'Facebook' },
  { id: 'flickr', title: 'Flickr' },
  { id: 'github', title: 'GitHub' },
  { id: 'gitlab', title: 'Gitlab' },
  { id: 'instagram', title: 'Instagram' },
  { id: 'linkedin', title: 'LinkedIn' },
  { id: 'mastodon', title: 'Mastodon' },
  { id: 'medium', title: 'Medium' },
  { id: 'rss', title: 'RSS' },
  { id: 'slack', title: 'Slack' },
  { id: 'soundcloud', title: 'Soundcloud' },
  { id: 'spotify', title: 'Spotify' },
  { id: 'stackoverflow', title: 'StackOverflow' },
  { id: 'telegram', title: 'Telegram' },
  { id: 'threads', title: 'Threads' },
  { id: 'tiktok', title: 'TikTok' },
  { id: 'twitch', title: 'Twitch' },
  { id: 'website', title: 'Website' },
  { id: 'whatsapp', title: 'WhatsApp' },
  { id: 'x', title: 'X (Twitter)' },
  { id: 'xing', title: 'Xing' },
  { id: 'youtube', title: 'YouTube' },
];

/**
 * The name a network is shown by.
 *
 * @param id The token a link stores.
 * @returns The network's title, or the token itself for an unknown network.
 */
export function networkTitle(id: string): string {
  return NETWORKS.find((network) => network.id === id)?.title ?? id;
}

/**
 * The networks ordered by title, as the choices of a select field.
 *
 * @returns One `[token, title]` pair per network, ordered by title.
 */
export function networkChoices(): [string, string][] {
  return [...NETWORKS]
    .sort((a, b) => a.title.localeCompare(b.title))
    .map(({ id, title }) => [id, title]);
}

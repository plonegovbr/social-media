import type { ConfigType } from '@plone/registry';
import { NETWORKS } from '@plonegovbr/social-media';

// Icons
import blueskyIcon from '../icons/bluesky.svg';
import discordIcon from '../icons/discord.svg';
import dockerIcon from '../icons/docker.svg';
import facebookIcon from '../icons/facebook.svg';
import flickrIcon from '../icons/flickr.svg';
import githubIcon from '../icons/github.svg';
import gitlabIcon from '../icons/gitlab.svg';
import instagramIcon from '../icons/instagram.svg';
import linkedinIcon from '../icons/linkedin.svg';
import mastodonIcon from '../icons/mastodon.svg';
import mediumIcon from '../icons/medium.svg';
import rssIcon from '../icons/rss.svg';
import slackIcon from '../icons/slack.svg';
import soundcloudIcon from '../icons/soundcloud.svg';
import spotifyIcon from '../icons/spotify.svg';
import stackoverflowIcon from '../icons/stack-overflow.svg';
import telegramIcon from '../icons/telegram.svg';
import threadsIcon from '../icons/threads.svg';
import tiktokIcon from '../icons/tiktok.svg';
import twitchIcon from '../icons/twitch.svg';
import twitterIcon from '../icons/twitter.svg';
import websiteIcon from '../icons/website.svg';
import whatsappIcon from '../icons/whatsapp.svg';
import xingIcon from '../icons/xing.svg';
import youtubeIcon from '../icons/youtube.svg';

export default function install(config: ConfigType) {
  // The icon of each network, by its token. The names and titles come from
  // the shared core package.
  const icons: Record<string, string> = {
    bluesky: blueskyIcon,
    discord: discordIcon,
    docker: dockerIcon,
    facebook: facebookIcon,
    flickr: flickrIcon,
    github: githubIcon,
    gitlab: gitlabIcon,
    instagram: instagramIcon,
    linkedin: linkedinIcon,
    mastodon: mastodonIcon,
    medium: mediumIcon,
    rss: rssIcon,
    slack: slackIcon,
    soundcloud: soundcloudIcon,
    spotify: spotifyIcon,
    stackoverflow: stackoverflowIcon,
    telegram: telegramIcon,
    threads: threadsIcon,
    tiktok: tiktokIcon,
    twitch: twitchIcon,
    website: websiteIcon,
    whatsapp: whatsappIcon,
    x: twitterIcon,
    xing: xingIcon,
    youtube: youtubeIcon,
  };

  for (const network of NETWORKS) {
    const networkInfo = { ...network, icon: icons[network.id] };
    config.registerUtility({
      name: network.id,
      type: 'socialNetwork',
      method: () => networkInfo,
    });
  }

  return config;
}

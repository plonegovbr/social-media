import { useRouteLoaderData } from 'react-router';
import type { Content, RootLoaderData } from '@plone/types';

/**
 * The content of the page, as the root route's loader holds it.
 *
 * Outside a data router, which Storybook and unit tests render in, there is
 * no route data: the hook then answers `undefined`, as a page without content.
 *
 * @returns The page's content, or `undefined`.
 */
export function useRootContent(): Content | undefined {
  let root: RootLoaderData | undefined;
  try {
    // A hook that throws outside a router: whether there is one does not
    // change while the component is mounted, so the call order holds.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    root = useRouteLoaderData<RootLoaderData>('root');
  } catch {
    root = undefined;
  }
  return root?.content;
}

/**
 * The one module the stories import Storybook's test helpers from.
 *
 * A play function takes `canvas` and `userEvent` from its context, and only
 * imports `expect`, `fn` and `within` from here. When Storybook moves its test
 * helpers again, this file changes, and the stories don't.
 */
// Import, then export: Storybook replaces `storybook/test` imports with the
// preview's own copy of the module, and its rewrite breaks on a re-export.
import { expect, fn, within } from 'storybook/test';

export { expect, fn, within };

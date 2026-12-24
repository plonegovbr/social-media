import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

type AxeOptions = Parameters<AxeBuilder['options']>[0];

export type AccessibilityCheckOptions = {
  /** CSS selectors to scope the check to. Left out checks the whole page. */
  include?: string[];
  /** CSS selectors to leave out of the check. */
  exclude?: string[];
  axeOptions?: AxeOptions;
  /** Axe rule ids to skip, each with a reason in the spec that disables it. */
  disabledRules?: string[];
};

/** Fails the test with the violations axe finds on the page. */
export async function expectNoAccessibilityViolations(
  page: Page,
  options: AccessibilityCheckOptions = {},
) {
  const builder = new AxeBuilder({ page });

  for (const selector of options.include ?? []) {
    builder.include(selector);
  }

  for (const selector of options.exclude ?? []) {
    builder.exclude(selector);
  }

  if (options.axeOptions) {
    builder.options(options.axeOptions);
  }

  if (options.disabledRules?.length) {
    builder.disableRules(options.disabledRules);
  }

  const { violations } = await builder.analyze();

  const violationSummary = violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    description: violation.description,
    help: violation.help,
    nodes: violation.nodes.map((node) => ({
      target: node.target,
      failureSummary: node.failureSummary,
    })),
  }));

  expect(violationSummary).toEqual([]);
}

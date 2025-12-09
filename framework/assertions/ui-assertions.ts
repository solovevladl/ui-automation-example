import { Expect, expect, Locator } from '@playwright/test';
import { PageElement } from '../page-elements/page-element';
import { TemplateData } from '../types/template-data';

interface AssertionOptions {
  timeout?: number;
  templateData?: TemplateData;
  soft?: boolean;
}

interface PrepareAssertion {
  timeout?: number;
  locator: Locator;
  resultExpect: Expect<object>;
}

export async function expectToBeVisible(
  element: PageElement,
  options?: AssertionOptions
): Promise<void> {
  const { locator, timeout, resultExpect } = prepareAssertion(element, options);
  await resultExpect(locator).toBeVisible({ timeout });
}

export async function expectToBeHidden(
  element: PageElement,
  options?: AssertionOptions
): Promise<void> {
  const { locator, timeout, resultExpect } = prepareAssertion(element, options);
  await resultExpect(locator).toBeHidden({ timeout });
}

export async function expectToHaveText(
  element: PageElement,
  value: string,
  options?: AssertionOptions
): Promise<void> {
  const { locator, timeout, resultExpect } = prepareAssertion(element, options);
  await resultExpect(locator).toHaveText(value, { timeout });
}

function prepareAssertion(element: PageElement, options?: AssertionOptions): PrepareAssertion {
  const { templateData, timeout, soft } = options || {};
  const resultExpect = expect.configure({ soft });
  const locator = element.getLocator(templateData);

  return { locator, resultExpect, timeout };
}

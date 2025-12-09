import { Locator, Page } from '@playwright/test';
import { TemplateData } from '../types/template-data';
import { formatTemplate } from '../helpers/string-helper';

interface PageElementProps {
  page: Page;
  selector: string;
  description: string;
}

interface ActionOptions {
  templateData?: TemplateData;
  timeout?: number;
}

interface PrepareAction {
  locator: Locator;
  timeout?: number;
}

export class PageElement {
  public readonly description: string;

  private readonly page: Page;
  private readonly selector: string;

  constructor({ page, description, selector }: PageElementProps) {
    this.page = page;
    this.description = description;
    this.selector = selector;
  }

  public async click(options?: ActionOptions): Promise<void> {
    const { locator, timeout } = this.prepareAction(options);
    await locator.click({ timeout });
  }

  public async fill(value: string, options?: ActionOptions): Promise<void> {
    const { locator, timeout } = this.prepareAction(options);
    await locator.fill(value, { timeout });
  }

  public async waitForVisible(options?: ActionOptions): Promise<void> {
    const { locator, timeout } = this.prepareAction(options);
    await locator.waitFor({ state: 'visible', timeout });
  }

  public async waitForHidden(options?: ActionOptions): Promise<void> {
    const { locator, timeout } = this.prepareAction(options);
    await locator.waitFor({ state: 'hidden', timeout });
  }

  public getLocator(templateData?: TemplateData): Locator {
    const selector = this.getSelector(templateData);

    return this.page.locator(selector).describe(this.description);
  }

  private prepareAction(options?: ActionOptions): PrepareAction {
    const { templateData, timeout } = options || {};
    const locator = this.getLocator(templateData);

    return { locator, timeout };
  }

  private getSelector(templateData?: TemplateData): string {
    const selector = templateData ? formatTemplate(this.selector, templateData) : this.selector;

    if (selector.includes('{') || selector.includes('}')) {
      throw new Error(
        `Failed to format template selector ${selector}\nTemplate data: ${JSON.stringify(templateData)}`
      );
    }

    return selector;
  }
}

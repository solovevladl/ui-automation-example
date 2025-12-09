import { Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly url: string;

  constructor(protected readonly page: Page) {}

  public async open(): Promise<void> {
    await this.page.goto(this.url);
    await this.waitForLoaded();
  }

  public abstract waitForLoaded(): Promise<void>;
}

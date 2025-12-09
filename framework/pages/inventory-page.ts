import { PageElement } from '../page-elements/page-element';
import { BasePage } from './base-page';

export class InventoryPage extends BasePage {
  protected readonly url = '/inventory.html';

  public readonly headerTitle = new PageElement({
    page: this.page,
    selector: '[data-test="title"]',
    description: 'Header title "Products"',
  });

  private readonly appLogo = new PageElement({
    page: this.page,
    selector: '.app_logo',
    description: 'App logo "Swag Labs"',
  });

  public async waitForLoaded(): Promise<void> {
    await this.appLogo.waitForVisible();
  }
}

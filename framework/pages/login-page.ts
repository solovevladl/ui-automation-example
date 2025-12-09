import { PageElement } from '../page-elements/page-element';
import { BasePage } from './base-page';

export class LoginPage extends BasePage {
  protected readonly url = '/';

  public readonly usernameInput = new PageElement({
    page: this.page,
    selector: '[data-test="username"]',
    description: 'Username input',
  });

  public readonly passwordInput = new PageElement({
    page: this.page,
    selector: '[data-test="password"]',
    description: 'Password input',
  });

  public readonly loginBtn = new PageElement({
    page: this.page,
    selector: '[data-test="login-button"]',
    description: 'Login button',
  });

  public readonly errorText = new PageElement({
    page: this.page,
    selector: '[data-test="error"]',
    description: 'Error text',
  });

  private readonly loginLogo = new PageElement({
    page: this.page,
    selector: '.login_logo',
    description: 'Login logo "Swag Labs"',
  });

  public async waitForLoaded(): Promise<void> {
    await this.loginLogo.waitForVisible();
  }
}

import { expectToHaveText } from 'assertions/ui-assertions';
import { LOGIN_PAGE_ERROR_TEXTS } from 'constants/login-page-error-texts';
import { USER_DATA } from 'constants/user-data';
import { test } from 'fixtures/main-test';

test.describe('Invalid Login', async () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('Login without username and password', async ({ loginPage }) => {
    await loginPage.loginBtn.click();

    await expectToHaveText(loginPage.errorText, LOGIN_PAGE_ERROR_TEXTS.USERNAME_REQUIRED);
  });

  test('Login without password', async ({ loginPage }) => {
    await loginPage.usernameInput.fill(USER_DATA.STANDARD_USER);
    await loginPage.loginBtn.click();

    await expectToHaveText(loginPage.errorText, LOGIN_PAGE_ERROR_TEXTS.PASSWORD_REQUIRED);
  });

  test('Login with invalid password', async ({ loginPage }) => {
    const invalidPassword = '1';

    await loginPage.usernameInput.fill(USER_DATA.STANDARD_USER);
    await loginPage.passwordInput.fill(invalidPassword);
    await loginPage.loginBtn.click();

    await expectToHaveText(
      loginPage.errorText,
      LOGIN_PAGE_ERROR_TEXTS.INVALID_USERNAME_OR_PASSWORD
    );
  });
});

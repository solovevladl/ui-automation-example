import { expectToBeVisible } from 'assertions/ui-assertions';
import { USER_DATA } from 'constants/user-data';
import { test } from 'fixtures/main-test';

test('Standard user login', async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.usernameInput.fill(USER_DATA.STANDARD_USER);
  await loginPage.passwordInput.fill(USER_DATA.PASSWORD);
  await loginPage.loginBtn.click();
  await inventoryPage.waitForLoaded();

  await expectToBeVisible(inventoryPage.headerTitle);
});

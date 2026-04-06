import { LoginPage } from './pages/login.page';
import { HomePage } from './pages/home.page';

describe('Smoke Suite', () => {
  const loginPage = new LoginPage();
  const homePage = new HomePage();

  const name = 'Edson';
  const lastname = 'Ortiz';
  const code = '123456';

  it('login test @smoke', () => {
    loginPage.visit();
    loginPage.login();
    homePage.addProductAndCheckout(name, lastname, code);
  });
});
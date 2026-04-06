import { Env } from '../utils/env.util';

export class LoginPage {
  private userInput = '#user-name';
  private passInput = '#password';
  private loginButton = '#login-button';
  private appLogo = '.app_logo';

  visit() {
    cy.visit('/');
  }

  login() {
    cy.get(this.userInput).type(Env.user);
    cy.get(this.passInput).type(Env.pass);
    cy.get(this.loginButton).click();
    cy.get(this.appLogo).should('be.visible');
  }
}
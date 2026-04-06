export class HomePage {
  private product = 'Sauce Labs Bike Light';
  private listProduct = '.inventory_item';
  private shoppingCart = '.shopping_cart_link';

  private checkout = '#checkout';
  private firstName = '#first-name';
  private lastName = '#last-name';
  private postCode = '#postal-code';
  private continueButton = '#continue';

  private idProduct = '.inventory_item_name';
  private finishButton = '#finish';

  private completeHeader = '.complete-header';
  private message = 'Thank you for your order!';

  addProductAndCheckout(name: string, lastname: string, code: string) {
    cy.contains(this.listProduct, this.product)
      .should('be.visible')
      .within(() => {
        cy.contains('button', 'Add to cart').click();
      });

    cy.get(this.shoppingCart).should('contain', '1');
    cy.get(this.shoppingCart).click();

    cy.get(this.idProduct).should('contain.text', this.product);
    cy.get(this.checkout).click();

    cy.get(this.firstName).type(name);
    cy.get(this.lastName).type(lastname);
    cy.get(this.postCode).type(code);
    cy.get(this.continueButton).click();


    cy.get(this.idProduct).should('contain.text', this.product);
    cy.get(this.finishButton).click();

    cy.get(this.completeHeader).should('have.text', this.message);
  }
}
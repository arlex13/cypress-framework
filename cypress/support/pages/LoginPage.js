import BasePage from "./BasePage";

// Page Object de la pantalla de login.
// Encapsula TODOS los selectores y acciones de esa página.
export default class LoginPage extends BasePage {
  elements = {
    username: () => cy.get("[data-test='username']"),
    password: () => cy.get("[data-test='password']"),
    submitBtn: () => cy.get("[data-test='login-button']"),
    error: () => cy.get("[data-test='error']"),
  };

  fillUsername(value) {
    this.elements.username().clear().type(value);
    return this;
  }

  fillPassword(value) {
    this.elements.password().clear().type(value);
    return this;
  }

  submit() {
    this.elements.submitBtn().click();
    return this;
  }

  getError() {
    return this.elements.error();
  }
}

// Clase base de la que heredan todos los Page Objects.
// Centraliza utilidades comunes de navegación.
export default class BasePage {
  visit(path = "/") {
    cy.visit(path);
    return this;
  }

  getTitle() {
    return cy.get(".title");
  }
}

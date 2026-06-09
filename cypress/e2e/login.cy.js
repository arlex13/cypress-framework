/// <reference types="cypress" />
import LoginPage from "../support/pages/LoginPage";
import InventoryPage from "../support/pages/InventoryPage";

describe("Login con Page Object Model", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  it("inicia sesión con usuario válido", () => {
    cy.loginAs("standard");
    inventoryPage.getTitle().should("have.text", "Products");
  });

  it("muestra error con usuario bloqueado", () => {
    cy.loginAs("locked");
    loginPage.getError().should("contain.text", "locked out");
  });
});

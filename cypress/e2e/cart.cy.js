/// <reference types="cypress" />
import InventoryPage from "../support/pages/InventoryPage";

describe("Carrito con Page Object Model", () => {
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    cy.loginAs("standard");
  });

  it("añade un producto y actualiza el badge", () => {
    inventoryPage.addProduct("sauce-labs-backpack");
    inventoryPage.elements.cartBadge().should("have.text", "1");
  });
});

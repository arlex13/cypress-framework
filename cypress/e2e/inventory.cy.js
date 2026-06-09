/// <reference types="cypress" />
import InventoryPage from "../support/pages/InventoryPage";

describe("Inventario con Page Object Model", () => {
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    cy.loginAs("standard");
  });

  it("lista los 6 productos", () => {
    inventoryPage.getItemCount().should("have.length", 6);
  });

  it("ordena de mayor a menor precio", () => {
    inventoryPage.sortBy("hilo");
    cy.get(".inventory_item_price").then(($p) => {
      const precios = [...$p].map((e) => parseFloat(e.innerText.replace("$", "")));
      expect(precios).to.deep.equal([...precios].sort((a, b) => b - a));
    });
  });

  it("añade un producto y actualiza el badge", () => {
    inventoryPage.addProduct("sauce-labs-backpack");
    inventoryPage.elements.cartBadge().should("have.text", "1");
  });
});

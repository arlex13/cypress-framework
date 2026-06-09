import BasePage from "./BasePage";

// Page Object del inventario de productos.
export default class InventoryPage extends BasePage {
  elements = {
    items: () => cy.get(".inventory_item"),
    sortDropdown: () => cy.get("[data-test='product-sort-container']"),
    cartBadge: () => cy.get(".shopping_cart_badge"),
    addToCart: (id) => cy.get(`[data-test='add-to-cart-${id}']`),
  };

  sortBy(value) {
    this.elements.sortDropdown().select(value);
    return this;
  }

  addProduct(id) {
    this.elements.addToCart(id).click();
    return this;
  }

  getItemCount() {
    return this.elements.items();
  }
}

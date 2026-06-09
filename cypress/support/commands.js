// Comando de alto nivel que delega en los Page Objects.
// Mantiene los tests legibles y desacoplados de los selectores.
import LoginPage from "./pages/LoginPage";

Cypress.Commands.add("loginAs", (userKey) => {
  cy.fixture("users").then((users) => {
    const user = users[userKey];
    const loginPage = new LoginPage();
    loginPage.visit().fillUsername(user.username).fillPassword(user.password).submit();
  });
});

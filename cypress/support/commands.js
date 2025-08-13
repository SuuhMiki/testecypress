Cypress.Commands.add("criarContato", (nome, telefone, email) => {
  cy.get('input[placeholder="Nome"]').clear().type(nome);
  cy.get('input[placeholder="E-mail"]').clear().type(email);
  cy.get('input[placeholder="Telefone"]').clear().type(telefone);
  cy.get("button.adicionar").click();
});

Cypress.Commands.add("limparContatos", () => {
  cy.get("body").then(($body) => {
    if ($body.find(".contato").length > 0) {
      cy.get(".contato").each(($el) => {
        cy.wrap($el).within(() => {
          cy.get("button.delete").click();
        });
      });
    }
  });
});

describe("experiência de delivery", () => {
  it("exibe cardápio, adiciona produto e abre checkout", () => {
    cy.intercept("GET", "/api/produtos", {
      statusCode: 200,
      body: [
        {
          id: 1,
          nome: "Burger da Casa",
          descricao: "Pão, carne e queijo",
          categoria: "Hambúrgueres",
          preco: 32.9,
          estoque: 5,
          ativo: true,
          imagemUrl: "",
        },
      ],
    }).as("products");

    cy.visit("/");
    cy.wait("@products");
    cy.contains("Burger da Casa").should("be.visible");
    cy.get('button[aria-label="Adicionar Burger da Casa"]').click();
    cy.contains("Sacola").click();
    cy.contains("Burger da Casa").should("be.visible");
    cy.contains("Continuar para entrega").click();
    cy.contains("Onde entregamos?").should("be.visible");
  });
});

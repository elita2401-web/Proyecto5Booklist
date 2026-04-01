describe("Filtrar productos", () => {
  it("usuario filtra productos por categoría", () => {

    cy.visit("http://localhost:8080");

    // esperar a que cargue la API
    cy.wait(2000);

    // seleccionar categoría REAL
    cy.get("select").select("fragrances");

    // verificar que hay productos (precio visible)
    cy.contains("$").should("exist");

  });
});
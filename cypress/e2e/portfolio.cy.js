describe("Portfolio", () => {
  it("navigates from Home to Projects and opens the workspace sign-in", () => {
    cy.visit("/");
    cy.contains("h1", "I build calm, useful digital experiences.");
    cy.contains("a", "View my work").click();
    cy.location("hash").should("eq", "#/projects");
    cy.contains("h2", "JSEK Electronics Marketplace").should("be.visible");
    cy.screenshot("projects");

    cy.get('nav[aria-label="Main navigation"]').contains("a", "Workspace").click();
    cy.location("hash").should("eq", "#/workspace");
    cy.contains("h1", "Sign in to your workspace.").should("be.visible");
    cy.get('input[name="password"]').should("have.attr", "type", "password");
    cy.screenshot("workspace");
  });

  it("saves a test message through the local backend and shows its receipt", function () {
    const { hostname } = new URL(Cypress.config("baseUrl"));
    if (hostname !== "localhost" && hostname !== "127.0.0.1") this.skip();

    cy.visit("/#/contact");
    cy.intercept("POST", "**/api/contacts").as("saveContact");
    cy.get('[name="firstName"]').type("Taylor");
    cy.get('[name="lastName"]').type("Example");
    cy.get('[name="email"]').type("taylor@example.com");
    cy.get('[name="phone"]').type("416-555-0100");
    cy.get('[name="message"]').type("Lab 4 local Cypress test.");
    cy.contains("button", "Send message").click();
    cy.wait("@saveContact").its("response.statusCode").should("eq", 201);
    cy.location("hash").should("match", /^#\/?$/);
    cy.contains('[role="status"]', "Thanks, Taylor!").should("be.visible");
    cy.screenshot("contact-receipt");
  });
});

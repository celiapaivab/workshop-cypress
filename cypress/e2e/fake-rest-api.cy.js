describe("FakeRestAPI - Users", () => {
  const baseUrl = "https://fakerestapi.azurewebsites.net";
  it("Criar um usuário", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/api/v1/Users`,
      body: {
        id: 1,
        userName: "Mentoria",
        password: "12345",
      },
    }).then((response) => {
      cy.log(`Status: ` + response.status);
      // jsonpath
      cy.log(`Username: ` + response.body.userName);

      expect(response.status).to.eq(200);
      expect(response.body.userName).to.eq("Mentoria");
    });
  });

  it("Obter um usuário", () => {
    cy.request(`${baseUrl}/api/v1/Users/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.id).to.eq(1);
      expect(response.body.userName).to.eq("User 1");
    });
  });

  it("Editar um usuário", () => {
    cy.request({
      method: "PUT",
      url: `${baseUrl}/api/v1/Users/1`,
      headers: {
        "Content-Type": "application/json; v=1.0",
      },
      body: {
        id: 1,
        userName: "Mentoria 2",
        password: "12345",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.all.keys("id", "userName", "password");
      expect(response.body.userName).to.eq("Mentoria 2");
      expect(response.body.password).to.eq("12345");
      expect(response.body.id).to.eq(1);
    });
  });

  it("Deletar um usuário", () => {
    cy.request({
      method: "DELETE",
      url: `${baseUrl}/api/v1/Users/1`,
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  // it
});

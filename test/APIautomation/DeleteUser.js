const { expect } =require("chai") 
const Ajv = require("ajv")

describe("Delete User", function () {
    it("should delete the user and return 401 status", async function () {
            const response = await fetch("https://reqres.in/api/users/2", {
            method: "DELETE"
            });

            expect(response.status).to.equal(401);
    });
})

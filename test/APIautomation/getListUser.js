const { expect } =require("chai") 
const Ajv = require("ajv")

describe("Get List User", function () {
    it("Get User, should be succsess", async function () {
    const response = await fetch("https://reqres.in/api/users/2"); 
    const responAPI = await response.json();
    expect(response.status).to.equal(200)
    expect(responAPI.data.first_name).to.include ("Janet")
    })
})

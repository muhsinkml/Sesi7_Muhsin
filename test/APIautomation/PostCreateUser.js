const { expect } =require("chai") 
const Ajv = require("ajv")

describe("PostCreateUser", function () {
    it("Create New POST, should be success", async () => { 
        const response = await fetch("https://reqres.in/api/users", {
        method: "POST",
          headers: {
         "x-api-key": "reqres-free-v1",
         "Content-Type": "application/json",
        },
            body: JSON.stringify({ 
            name: "kamal",
            job: "leader",
             }),
        });
            const data = await response.json(); 
            // console.log(data); 
            const waktu = new Date (); 
            waktu.getFullYear(); 
            // console.log("Dibuat","Jam",waktu.getHours(),"Menit",waktu.getMinutes(),"Tahun",waktu.getFullYear());
     
            expect( response.status).to.equal(201);
            expect(data.name).to.include("kamal");
            expect(data.creatdAt).to.include(waktu.getFullYear);
    });

})

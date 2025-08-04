const { expect } =require("chai") 
const Ajv = require("ajv")

describe("Patch Update User", function () {    
    it("Create New PATCH, should be success", async () => { 
        const response = await fetch("https://reqres.in/api/users/2", {
        method: "PATCH", 
          headers: { 
         "x-api-key": "reqres-free-v1", 
         "Content-Type": "application/json",
        },
            body: JSON.stringify({
            name: "kamal",
            job: "qa",
             }),
        });
            const data = await response.json(); 
            // console.log(data); 
            
            const waktu = new Date (); 
            waktu.getFullYear();
            // console.log("Update","Jam",waktu.getHours(),"Menit",waktu.getMinutes(),"Tahun",waktu.getFullYear());

            expect( response.status).to.equal(200);
            expect(data.name).to.include("kamal");
            expect(data.job).to.include("qa");
            expect(data.creatdAt).to.include(waktu.getFullYear);

    });

})

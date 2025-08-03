const { expect } =require("chai") 
const Ajv = require("ajv")

describe("Get List User", function () {
    it("Get User, should be succsess", async function () {
    const response = await fetch("https://reqres.in/api/users/2"); 
    const responAPI = await response.json();
    expect(response.status).to.equal(200)
    expect(responAPI.data.first_name).to.include ("Janet")
    })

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
    
    it("Create New PUT, should be success", async () => { 
        const response = await fetch("https://reqres.in/api/users/2", {
        method: "PUT", 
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

    it("should delete the user and return 401 status", async function () {
            const response = await fetch("https://reqres.in/api/users/2", {
            method: "DELETE"
            });
            
            expect(response.status).to.equal(401);
    });

     it("validate json schema", async () => {
        const responseData = {
            name: "Gajah Lucu",
            age: 60,
            isActive: true,
            };  
            const schema = {
            "$schema": "http://json-schema.org/draft-07/schema#",
                "title": "Generated schema for Root",
                "type": "object",
                "properties": {
                    "name": {
                    "type": "string"
                    },
                    "age": {
                    "type": "number"
                    },
                    "isActive": {
                    "type": "boolean"
                    }
                },
                "required": [
                    "name",
                    "age",
                    "isActive"
                ]
            };
            const ajv = new Ajv({allErrors: true});
            const validate = ajv.compile(schema);
            const isValid = validate(responseData);
            const errorMessage = JSON.stringify(validate.errors,null, 2);
            expect(isValid, errorMessage).to.be.true;
            // console.log(responseData) 
            // console.log(schema) 
        })
})

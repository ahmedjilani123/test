const cds = require("@sap/cds");

module.exports=async(srv)=>{
    srv.on("Userlogin",async (req)=>{
        const {name}=req.data;
        return [
            {
                Name:name,
                Email:"ahmed@gmail.com"
            },
             {
                Name:"ahmeds",
                Email:"ahmeds@gmail.com"
            },
             {
                Name:"ahmedg",
                Email:"ahmedg@gmail.com"
            }
        ]

    })
}
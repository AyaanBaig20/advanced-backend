import express from "express"
let app = express()

let PORT = process.env.PORT || 1002
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);  
})
app.get("/",(req,res)=>{
   res.json({message:`product services ${PORT}`});
})
import express from "express"

let app = express()

app.listen(3000,()=>{
    console.log("server is running ");
})
app.get("/",(req,res)=>{
    return res.status(200).json({message:"working "})
})
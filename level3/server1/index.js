import express from "express"

let app = express()
let PORT = process.env.PORT

app.listen(PORT,()=>{
    console.log("server is running ");
})
app.get("/",(req,res)=>{
    return res.status(200).json({message:`working ${PORT}`})
})
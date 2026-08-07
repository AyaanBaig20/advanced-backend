import express from "express"
import dotenv from "dotenv"

dotenv.config()
let app = express()
let PORT = process.env.PORT || 8003

app.listen(PORT,()=>{
    console.log("server is running ");
})
app.get("/",(req,res)=>{
    return res.status(200).json({message:"Hello from products services"})
})
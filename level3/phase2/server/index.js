import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"

dotenv.config()
let app = express()

let PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);  
})
app.get("/",(req,res)=>{
   res.json({message:`working ${PORT}`});
})

app.use("/auth",proxy("http://auth:1001"))
app.use("/product",proxy("http://product:1002"))
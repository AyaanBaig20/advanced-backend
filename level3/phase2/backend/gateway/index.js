import express from "express"
import proxy from "express-http-proxy";

let app = express()
let PORT = 8000

app.listen(PORT,()=>{
    console.log("server is running ");
})
app.get("/",(req,res)=>{
    return res.status(200).json({message:"Hello from gateway"})
})

app.use("/auth",proxy("http://localhost:8001"))
app.use("/order",proxy("http://localhost:8002"))
app.use("/product",proxy("http://localhost:8003"))
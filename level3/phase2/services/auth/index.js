import express from "express"

let app = express()

let PORT = process.env.PORT || 1001
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);  
})
app.get("/",(req,res)=>{
   res.json({message:`auth services ${PORT}`});
})
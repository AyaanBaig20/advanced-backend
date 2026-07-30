import express, { json } from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import userModel from "./model/user.model.js"
import Redis from "ioredis"
import { ratelimit } from "./middleware/ratelimit.js"
import { sendEmail } from "./lib/sendEmail.js"
import emailQueue from "./queue.js"
dotenv.config()

let app = express()
let PORT = process.env.PORT || 8000

export const redis = new Redis(process.env.REDIS_URL)

app.use(express.json())

app.listen(PORT,()=>{
    console.log("server is running ");
})

app.get("/",(req,res)=>{
    return res.status(200).json({message:"hello"})
})

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("db connected ");
  }).catch((err)=>{
    console.log(err);
  })
}
connectDB()

// create user 
app.post("/api/create",async(req,res)=>{
    let {name,email,password}= req.body
    const user = await userModel.create({
        name,
        email,
        password
    })
    await emailQueue.add("send-email",{email})
    await redis.del("user:all")
    return res.status(200).json({message:"usercreated",user})
})

// get all user // without redis 
app.get("/api/get",async(req,res)=>{
    let allUser = await userModel.find({})
    if (allUser.length == 0) {
       return res.status(400).json({message:"no user in DB"})  
    }
     return res.status(200).json({message:"user Data",allUser})
})

// get all user // with redis 
app.get("/api/redis-get",ratelimit,async(req,res)=>{
  let cached =await redis.get("user:all")
  if (cached) {
    cached = JSON.parse(cached)
    return res.status(200).json(cached)
  }
    let allUser = await userModel.find({})
    await redis.set("user:all",JSON.stringify(allUser))
    return res.status(200).json(allUser)
})

// get opt 
app.post("/otp/get", async (req, res) => {
    const { email } = req.body;

    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    await redis.set(`otp:${email}`, otp, "EX", 30);

    return res.status(200).json({ otp }); // For testing only
});

app.post("/otp/verify", async (req, res) => {
    const { email, userOtp } = req.body;

    const otp = await redis.get(`otp:${email}`);

    if (!otp) {
        return res.status(400).json({ message: "OTP expired" });
    }

    if (userOtp !== otp) {
        return res.status(400).json({ message: "Wrong OTP" });
    }

    await redis.del(`otp:${email}`);

    return res.status(200).json({ message: "Login successful" });
});
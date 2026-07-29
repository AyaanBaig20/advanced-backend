import mongoose from "mongoose";

let userSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String
},{
    timestamps:true
})

let userModel =mongoose.model("user",userSchema)

export default userModel
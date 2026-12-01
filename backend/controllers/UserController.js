import UserModel from "../models/UserModel.js"
import bcrypt from "bcrypt"

export const signup = async (req,res)=>{

    const hashedpassword = await bcrypt.hash(req.password,10)

    const newUser = await UserModel.create({
        username: req.username,
        email: req.email,
        password: hashedpassword
    })

    res.json({message: "User Registered Successfully",newUser})
}

export const Getusers = async (req,res)=>{
    const users = await UserModel.find();
    res.json(users)
}
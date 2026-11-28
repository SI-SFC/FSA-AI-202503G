import UserModel from "../models/UserModel.js"
import bcrypt from "bcrypt"

export const signup = async (req,res)=>{
    const newUser = new UserModel({
        username: req.username,
        email: req.email,
        password: bcrypt.hash(req.password)
    })

    await newUser.save();

    res.json({message: "User Registered Successfully",newUser})
}

export const Getusers = async (req,res)=>{
    const users = await UserModel.find();
    res.json(users)
}
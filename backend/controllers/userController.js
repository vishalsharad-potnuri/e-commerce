import userModel from "../models/usermodels.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator"
import { response } from "express";

const loginuser = async(req,res) => {
     const {email,password} = req.body;
     try{
        const user = await userModel.findOne({email});
        if(!user){
            return res.json({success:false,message:"User doesn't exit"});
        }
        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            return res.json({success:false,message:"Invalid password"})
        }
        const token = createtoken(user._id);
        res.json({success:true,token})
     }catch(error){
        console.log(error);

     }
}

const createtoken=(id)=>{
     return jwt.sign({id},process.env.JWT_SECRET)
}

const registeruser = async (req, res) => {
    const { name, password, email } = req.body;

    try {

        const exists = await userModel.findOne({ email });

        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Enter valid email" });
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter strong password" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password, salt);

        const newuser = new userModel({
            name,
            email,
            password: hashedpassword
        });

        const user = await newuser.save();
        const token = createtoken(user._id);

        res.json({ success: true, token });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}
export {loginuser,registeruser}
import validator from 'validator';
import userModel from "../models/usermodel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const createToken = (id) =>{
    return jwt.sign({id},process.env.JWT_SECRET)
}


//route for user login

const loginUser= async (req,res) =>{

    try {

        const {email, pass} = req.body;

        const user = await userModel.findOne({email})

        if (!user) {
            return res.json({success:false, message:"user doesn't exists"})
        }

        const isMatch = pass === user.pass ;

        if (isMatch) {
            const token = createToken(user._id)
            res.json({success:true, token})
        }

        else{
            res.json({success:false, message:"Invalid credentials"})
        }
        
    } catch (error) {
         console.log(error);
        res.json({success:false, message:error.message})
    }

}


//route for user register

const registerUser = async(req,res) =>{

    try {

        const {name, email, pass} = req.body;

        // checking user already exists or not

        const exists =await userModel.findOne({email})
        if (exists) {
            return res.json({success:false, message:"user already exists"})
        }

        // validating email format  & strong password

        if (!validator.isEmail(email)) {
             return res.json({success:false, message:"please enter a valid email"})
        }
        
         if (pass.length < 7) {
             return res.json({success:false, message:"please enter a strong password"})
        }

        const newUser = new userModel({
            name,
            email,
            pass,
        })

        const user = await newUser.save()

        const token = createToken(user._id)

        res.json({success:true,token})


    } catch (error) {

        console.log(error);
        res.json({success:false, message:error.message})
        
        
    }

}

//route for admin login

const adminLogin= async(req,res) =>{


}

export{loginUser, registerUser, adminLogin}
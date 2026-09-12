import { Router } from "express";
import userModel from "../models/user.model.js";

import bcrypt from "bcryptjs";
import {generateTokens, verifyAccessToken, verifyRefereshToken } from "../utils/auth.js";
const router = Router();


router.post('/register',async(req,res)=>{
    const {name,email,password} = req.body;

    const isUserExist = await userModel.findOne({email})
    if(isUserExist){
        return res.status(400).json({
            message:"User already exists",
            errors:[
                {
                    path:"email",
                    message:"User already exists"
                }
            ]
        })
    }

    const user = await userModel.create({
        name,
        email,
        passwordHash:await bcrypt.hash(password,10)
    })

    const {accessToken,refreshToken} = generateTokens({userId:user._id});

    user.refreshToken= refreshToken
    await user.save();

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true


        
    })

    res.status(201).json({
        message:"User registerd Successfully",
        data:{
            user:{
                name:user.name,
                email:user.email,
            },
            accessToken
        }
    })

});



router.get("/me",async (req,res)=>{
    const accessToken = req.headers.authorization?.split(" ")[1];

    try{
        const decoded = verifyAccessToken(accessToken);
        // if(!decoded) throw Error

        const user = await userModel.findById(decoded.id)
        return res.status(200).json({
            message:"user fetched successfully",
            data :{
                user:{
                    name:user.name,
                    email:user.email
                }
            }
        })
    }catch(e){
        return res.status(400).json({
            "message":'Unathorized access'
        })
    }
});


router.post("/refresh",async(req,res)=>{
    const refreshToken = req.cookies.refreshToken;

    if(!refreshToken){
        return res.status(400).json({
            message:"Unauthorized access referesh token not found"
        })
    }

    try{

        const decoded = verifyRefereshToken(refreshToken)

        const user = await userModel.findById(decoded.id)

        if(refreshToken != user.refreshToken){
            user.refreshToken = null;
            await user.save();

            return res.status(401).json({
                message:"Unathorized , refresh token mismatch"
            })
        }
        const {accessToken,refreshToken:newRefreshToken} = generateTokens({userId:user._id});

        res.cookie("refreshToken",newRefreshToken,{httpOnly:true})

        user.refreshToken = newRefreshToken;
        await user.save();

        return res.status(200).json({
            message:"Token refreshed successfully",
            accessToken
        })

    }catch(e){
        return res.status(401).json({
            message:"Unathorized access"
        })
    }
})
export default router;
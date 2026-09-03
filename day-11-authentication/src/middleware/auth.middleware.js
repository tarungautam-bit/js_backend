import jwt from 'jsonwebtoken';
import userModel from '../models/user.model.js';

export const authenticate = async (req,res,next)=>{



   const token=  req.headers.authorization;

   if(!token) return res.status(401).json({message:"Token Required"})

       

    let data = null;
    try{
         data = jwt.verify(token, process.env.JWT_SECRET);

    }catch(e){
        return res.status(401).json({
            "message":"Unauthorized Access"
        })
    }


   console.log(data)
   const user = await userModel.findById(data.id);

   if(!user) return res.status(401).json({message:"Unauthorized access"})


   
   req.user = user;

   next();
}
import {body,validationResult} from 'express-validator'

export const registerValidation =[
    body("email").exists().withMessage("Email is Required").isEmail().withMessage("Invalid Email"),
    body("phone").exists().withMessage("Phone Number is Required").isMobilePhone("en-IN").withMessage("Invalid Phone"),
    body("password").trim().exists().wiithMessage("Passoword Required").isLength({min:6}).withMessage("Password must be 6 characters long"),
    (req,res)=>{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({
                message:"Invalid Request",
                errors:errors.array()
            })
        }
    }
];
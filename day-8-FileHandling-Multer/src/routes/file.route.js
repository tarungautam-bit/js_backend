const express = require('express');
const uploads = require('../config/multer');

const router = express.Router();


router.post('/',uploads.single("image"),(req,res)=>{
    try{

        let body = req.body;
        let file = req.file;

        console.log(file);
        console.log(body);

        
        res.status(200).json({
            message:"File Recieved Succssfully"

        })
    }catch(e){
        res.status(500).json({
            message:"Internal Server Errror"
        })
    }
})
module.exports = router;

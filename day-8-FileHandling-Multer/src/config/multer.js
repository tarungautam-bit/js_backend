const multer = require('multer')

//Disk Storage for local
const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/")
    },
    filename:(req,file,cb)=>{
        // console.log("in filenmae->",file);
        cb(null,Date.now()+"-"+file.originalname);
    }
});


//Storage for server
// const storage = multer.memoryStorage()

const uploads = multer({storage});

module.exports = uploads
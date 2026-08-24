let mongoose = require('mongoose');




const connectDb = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('mongodb connected')
    }catch(e){
        console.log("error while connecting db ",e)
    }
}

module.exports = connectDb;
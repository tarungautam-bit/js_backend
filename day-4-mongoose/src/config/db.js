const mongoose=require('mongoose');
const connectDB = async ()=>{
    try{
        await mongoose.connect('mongodb+srv://tgautam8126_db_user:DMY91A5uqUPc23OQ@cluster0.flxwdru.mongodb.net/');
        console.log('MongoDB connected');
    }catch(e){
        console.log(`Connection Error ${e}`);
    }
}

module.exports = connectDB;
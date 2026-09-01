import mongoose  from "mongoose";

const connectDb = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)

        console.log('mongodb connected')
    }catch(e){
        console.log(e.message);
    }
}

export default connectDb;
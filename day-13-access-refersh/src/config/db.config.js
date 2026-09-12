import config from "./config.js";
import mongoose from "mongoose";

async function connectDb(){
    try{
      await  mongoose.connect(config.MONGO_URI)
        console.log('Mongo DB connected');

    }catch(e){
        console.log(e);

    }
}
export default connectDb;
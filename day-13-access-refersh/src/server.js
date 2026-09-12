import app from "./app/app.js";
import connectDb from "./config/db.config.js";

await connectDb();

app.listen(3000,()=>{
    console.log("Server running in port 3000")
})
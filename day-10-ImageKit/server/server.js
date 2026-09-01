import dotenv from "dotenv";
import app from "./src/app.js";
import connectDb from "./src/config/db.config.js";

dotenv.config();

const startServer = async () => {
    try {
        await connectDb();

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
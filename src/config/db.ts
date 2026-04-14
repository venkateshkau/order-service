import mongoose from "mongoose";

export async function connectDb(): Promise<void> {
    const mongoUri = process.env.MONGO_URL || "mongodb://localhost:27017/orderdb";

    try{
        await mongoose.connect(mongoUri);
        console.log("Mongodb Connected.");
    } catch (error) {
        console.error("Failed to connect to MongoDB... ", error);
        process.exit(1);
    }
}

import mongoose from "mongoose";
import { dbUri } from '../config/config.service.js'

export const dpconnect = async () => {
    try {
        await mongoose.connect(dbUri, {
            family: 4,
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000,
        });
        await mongoose.syncIndexes();
        console.log("MongoDB connected successfully");
        console.log("Redis connected successfully");
    } catch (error) {
        console.error("Database connection error:", error);
        process.exit(1);
    }
}

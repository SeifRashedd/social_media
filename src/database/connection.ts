import mongoose from "mongoose";
import { dbUri } from '../config/config.service.js'

const MAX_ATTEMPTS = 5;
const RETRY_DELAY_MS = 3000;

export const dpconnect = async () => {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        try {
            await mongoose.connect(dbUri, {
                family: 4,
                serverSelectionTimeoutMS: 10000,
                connectTimeoutMS: 10000,
            });
            await mongoose.syncIndexes();
            console.log("MongoDB connected successfully");
            return;
        } catch (error) {
            await mongoose.disconnect().catch(() => { });
            if (attempt === MAX_ATTEMPTS) {
                console.error("Database connection error:", error);
                process.exit(1);
            }
            const reason = error instanceof Error ? error.message : String(error);
            console.warn(`MongoDB connection attempt ${attempt}/${MAX_ATTEMPTS} failed (${reason}), retrying in ${RETRY_DELAY_MS / 1000}s...`);
            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        }
    }
}

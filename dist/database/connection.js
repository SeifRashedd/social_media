"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dpconnect = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_service_js_1 = require("../config/config.service.js");
const MAX_ATTEMPTS = 5;
const RETRY_DELAY_MS = 3000;
const dpconnect = async () => {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        try {
            await mongoose_1.default.connect(config_service_js_1.dbUri, {
                family: 4,
                serverSelectionTimeoutMS: 10000,
                connectTimeoutMS: 10000,
            });
            await mongoose_1.default.syncIndexes();
            console.log("MongoDB connected successfully");
            return;
        }
        catch (error) {
            await mongoose_1.default.disconnect().catch(() => { });
            if (attempt === MAX_ATTEMPTS) {
                console.error("Database connection error:", error);
                process.exit(1);
            }
            const reason = error instanceof Error ? error.message : String(error);
            console.warn(`MongoDB connection attempt ${attempt}/${MAX_ATTEMPTS} failed (${reason}), retrying in ${RETRY_DELAY_MS / 1000}s...`);
            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        }
    }
};
exports.dpconnect = dpconnect;
//# sourceMappingURL=connection.js.map
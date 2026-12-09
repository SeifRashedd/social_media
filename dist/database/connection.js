"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dpconnect = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_service_js_1 = require("../config/config.service.js");
// import { client } from "./redis_connection.js";
const dpconnect = async () => {
    try {
        await mongoose_1.default.connect(config_service_js_1.dbUri, {
            family: 4,
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000,
        });
        await mongoose_1.default.syncIndexes();
        console.log("MongoDB connected successfully");
        // await client.connect()
        console.log("Redis connect");
    }
    catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};
exports.dpconnect = dpconnect;
//# sourceMappingURL=connection.js.map
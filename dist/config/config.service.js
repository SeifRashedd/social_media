"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pass_user = exports.email_user = exports.google_client_id = exports.jwt_refresh_exp = exports.jwt_access_exp = exports.jwt_refresh_secret = exports.jwt_access_secret = exports.encAlgo = exports.encIvLength = exports.encKey = exports.salt = exports.redisUri = exports.dbUri = exports.port = void 0;
const dotenv_1 = require("dotenv");
const path_1 = require("path");
const envFilePath = (0, path_1.resolve)(`.env.${process.env["NODE_ENV"] || "development"}`);
(0, dotenv_1.config)({
    path: envFilePath
});
function requireEnv(key) {
    const value = process.env[key];
    if (value === undefined || value === "") {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return value;
}
function requireNumberEnv(key) {
    const value = Number(requireEnv(key));
    if (Number.isNaN(value)) {
        throw new Error(`Environment variable ${key} must be a number`);
    }
    return value;
}
exports.port = requireNumberEnv("PORT");
exports.dbUri = requireEnv("DB_URI");
exports.redisUri = requireEnv("REDIS_URI");
exports.salt = requireNumberEnv("SALT");
exports.encKey = requireEnv("ENC_KEY");
exports.encIvLength = requireNumberEnv("ENC_IV_LENGTH");
exports.encAlgo = requireEnv("ENC_IV_ALGO");
exports.jwt_access_secret = requireEnv("JWT_ACCESS_SECRET");
exports.jwt_refresh_secret = requireEnv("JWT_REFRESH_SECRET");
exports.jwt_access_exp = requireNumberEnv("JWT_ACCESS_EXP");
exports.jwt_refresh_exp = requireEnv("JWT_REFRESH_EXP");
exports.google_client_id = requireEnv("GOOGLE_CLIENT_ID");
exports.email_user = requireEnv("EMAIL_USER");
exports.pass_user = requireEnv("EMAIL_PASS");
//# sourceMappingURL=config.service.js.map
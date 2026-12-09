import { config } from "dotenv";
import { resolve } from "path";

const envFilePath = resolve(`.env.${process.env["NODE_ENV"] || "development"}`);

config({
    path: envFilePath
});

function requireEnv(key: string): string {
    const value = process.env[key];
    if (value === undefined || value === "") {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return value;
}

function requireNumberEnv(key: string): number {
    const value = Number(requireEnv(key));
    if (Number.isNaN(value)) {
        throw new Error(`Environment variable ${key} must be a number`);
    }
    return value;
}

export const port: number = requireNumberEnv("PORT");
export const dbUri: string = requireEnv("DB_URI");
export const redisUri: string = requireEnv("REDIS_URI");
export const salt: number = requireNumberEnv("SALT");
export const encKey: string = requireEnv("ENC_KEY");
export const encIvLength: number = requireNumberEnv("ENC_IV_LENGTH");
export const encAlgo: string = requireEnv("ENC_IV_ALGO");
export const jwt_access_secret: string = requireEnv("JWT_ACCESS_SECRET");
export const jwt_refresh_secret: string = requireEnv("JWT_REFRESH_SECRET");
export const jwt_access_exp: number = requireNumberEnv("JWT_ACCESS_EXP");
export const jwt_refresh_exp: string = requireEnv("JWT_REFRESH_EXP");
export const google_client_id: string = requireEnv("GOOGLE_CLIENT_ID");
export const email_user: string = requireEnv("EMAIL_USER");
export const pass_user: string = requireEnv("EMAIL_PASS");

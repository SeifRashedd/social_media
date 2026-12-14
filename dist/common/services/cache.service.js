"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cacheService = exports.CacheService = void 0;
const redis_1 = require("redis");
const config_service_1 = require("../../config/config.service");
class CacheService {
    client;
    constructor() {
        this.client = (0, redis_1.createClient)({
            url: config_service_1.redisUri
        });
        this.client.on("error", (err) => {
            console.error("Redis Client Error:", err);
        });
        this.connect();
    }
    async connect() {
        try {
            await this.client.connect();
            console.log("Redis connected successfully");
        }
        catch (e) {
            console.error("Redis connection error:", e);
        }
    }
    set = async ({ key, value, ttl }) => {
        const data = typeof value === 'string' ? value : JSON.stringify(value);
        if (data === undefined) {
            throw new Error(`Cannot cache value of type "${typeof value}" for key "${key}"`);
        }
        const options = (typeof ttl === 'number' && ttl > 0) ? { EX: ttl } : undefined;
        return await this.client.set(key, data, options);
    };
    get = async ({ key }) => {
        const data = await this.client.get(key);
        if (data === null)
            return null;
        try {
            return JSON.parse(data);
        }
        catch {
            return data;
        }
    };
    incr = async ({ key, incr = 1 }) => {
        return await this.client.incrBy(key, incr);
    };
    ttl = async ({ key }) => {
        return await this.client.ttl(key);
    };
    expire = async ({ key, ttl }) => {
        return await this.client.expire(key, ttl);
    };
    exists = async ({ key }) => {
        return await this.client.exists(key);
    };
    del = async ({ keys }) => {
        return await this.client.del(keys);
    };
    keys = async ({ prefix }) => {
        return await this.client.keys(`${prefix}*`);
    };
    delByPrefix = async ({ prefix }) => {
        const foundKeys = await this.keys({ prefix });
        if (foundKeys.length === 0)
            return 0;
        return await this.client.del(foundKeys);
    };
    userKeyBase = ({ userId }) => {
        return `user::${userId}`;
    };
    userRevokeKey = ({ userId, jti }) => {
        return `${this.userKeyBase({ userId })}::revoke::${jti}`;
    };
    userSubjectedOtpKey = ({ userId, subject }) => {
        return `${this.userKeyBase({ userId })}::${subject}`;
    };
    userTrialsOtpKey = ({ userId, subject }) => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::trials`;
    };
    userBlockOtpKey = ({ userId, subject }) => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::block`;
    };
    userWrongOtpTrialsKey = ({ userId, subject }) => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::wrong_trials`;
    };
    userWrongOtpBlockKey = ({ userId, subject }) => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::wrong_block`;
    };
    userVerifiedOtpKey = ({ userId, subject }) => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::verified`;
    };
}
exports.CacheService = CacheService;
exports.cacheService = new CacheService();
//# sourceMappingURL=cache.service.js.map
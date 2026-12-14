import { createClient, RedisClientType } from "redis";
import { redisUri } from "../../config/config.service";
import { emailEventsEnum } from "../enums";

export class CacheService {
    private client: RedisClientType

    constructor() {
        this.client = createClient({
            url: redisUri
        })
        this.client.on("error", (err) => {
            console.error("Redis Client Error:", err);
        });
        this.connect()
    }

    async connect() {
        try {
            await this.client.connect()
            console.log("Redis connected successfully");
        } catch (e) {
            console.error("Redis connection error:", e);
        }
    }

    set = async ({ key, value, ttl }: { key: string, value: any, ttl?: number }): Promise<string | null> => {
        const data: string | undefined = typeof value === 'string' ? value : JSON.stringify(value)
        if (data === undefined) {
            throw new Error(`Cannot cache value of type "${typeof value}" for key "${key}"`)
        }
        const options = (typeof ttl === 'number' && ttl > 0) ? { EX: ttl } : undefined
        return await this.client.set(key, data, options)
    }

    get = async <T = unknown>({ key }: { key: string }): Promise<T | null> => {
        const data = await this.client.get(key)
        if (data === null) return null
        try {
            return JSON.parse(data) as T
        } catch {
            return data as T
        }
    }

    incr = async ({ key, incr = 1 }: { key: string, incr?: number }): Promise<number> => {
        return await this.client.incrBy(key, incr)
    }

    ttl = async ({ key }: { key: string }): Promise<number> => {
        return await this.client.ttl(key)
    }

    expire = async ({ key, ttl }: { key: string, ttl: number }): Promise<number> => {
        return await this.client.expire(key, ttl)
    }

    exists = async ({ key }: { key: string }): Promise<number> => {
        return await this.client.exists(key)
    }

    del = async ({ keys }: { keys: string | string[] }): Promise<number> => {
        return await this.client.del(keys)
    }

    keys = async ({ prefix }: { prefix: string }): Promise<string[]> => {
        return await this.client.keys(`${prefix}*`)
    }

    delByPrefix = async ({ prefix }: { prefix: string }): Promise<number> => {
        const foundKeys = await this.keys({ prefix })
        if (foundKeys.length === 0) return 0
        return await this.client.del(foundKeys)
    }



    userKeyBase = ({ userId }: { userId: string }): string => {
        return `user::${userId}`
    }

    userRevokeKey = ({ userId, jti }: { userId: string, jti: string }): string => {
        return `${this.userKeyBase({ userId })}::revoke::${jti}`
    }

    userSubjectedOtpKey = ({ userId, subject }: { userId: string, subject: emailEventsEnum }): string => {
        return `${this.userKeyBase({ userId })}::${subject}`
    }

    userTrialsOtpKey = ({ userId, subject }: { userId: string, subject: emailEventsEnum }): string => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::trials`
    }

    userBlockOtpKey = ({ userId, subject }: { userId: string, subject: emailEventsEnum }): string => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::block`
    }

    userWrongOtpTrialsKey = ({ userId, subject }: { userId: string, subject: emailEventsEnum }): string => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::wrong_trials`
    }

    userWrongOtpBlockKey = ({ userId, subject }: { userId: string, subject: emailEventsEnum }): string => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::wrong_block`
    }

    userVerifiedOtpKey = ({ userId, subject }: { userId: string, subject: emailEventsEnum }): string => {
        return `${this.userSubjectedOtpKey({ userId, subject })}::verified`
    }

}

export const cacheService = new CacheService()

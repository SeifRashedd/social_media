import { createClient, RedisClientType } from "redis";
import { redisUri } from "../../config/config.service";

export class CacheService {
    private client: RedisClientType

    constructor() {
        this.client = createClient({
            url: redisUri
        })
        this.connect()
    }



    async connect() {

        try {
            await this.client.connect()
        }

        catch (e) {
            this.client.on("error", function (err) {
                console.error("Redis Client Error:", err);
            });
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
}

export const cacheService = new CacheService()

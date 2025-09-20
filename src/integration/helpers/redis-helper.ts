import { createClient, type RedisClientType } from "redis";
import { PROPERTIES } from "../../application/config/properties"

export class RedisHelper {
    private readonly redisClient: RedisClientType

    constructor() {
		this.redisClient = createClient({
			url: PROPERTIES.REDIS.URL

		});
		this.redisClient.connect();
	}

    async set(key: string, value: string): Promise<number> {
        return await this.redisClient.lPush(key, value);
    }

    async get(key: string): Promise<string | null> {
        const value = await this.redisClient.lIndex( key, -1);
        return value;
    }

    async getAll(key: string): Promise<any>{
        const values = await this.redisClient.lRange(key,0,-1);
        
        return values
    }

    async clear(key: string): Promise<void>{
        await this.redisClient.del(key)
    }

}

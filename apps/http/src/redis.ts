import { createClient, RedisClientType } from "redis"
import {REDIS_URL} from "@repo/common/extras"
const redisUrl = REDIS_URL ?? "redis://localhost:6379"

const client: RedisClientType = createClient({
    url: redisUrl,
})

client.on("error", (err) => {
    console.error("Redis Client Error", err)
})

let connectPromise: Promise<RedisClientType> | null = null

export const getRedisClient = async () => {
    if (client.isReady) {
        return client
    }

    if (!connectPromise) {
        connectPromise = client.connect().catch((err) => {
            connectPromise = null
            throw err
        })
    }

    return connectPromise
}

export default client

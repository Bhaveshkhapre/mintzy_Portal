import { createClient } from "redis";

const globalForRedis = globalThis;

export const redis =
  globalForRedis.redis ??
  createClient({
    url: process.env.REDIS_URL,
  });

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis;
}

redis.on("error", (err) => {
  console.error("Redis Client Error", err);
});

if (!redis.isOpen) {
  redis.connect().catch(console.error);
}

export default redis;

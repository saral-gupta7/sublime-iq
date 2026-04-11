import { Redis } from "@upstash/redis";

type RedisClient = InstanceType<typeof Redis>;

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

const redisClient: RedisClient | null =
  redisUrl && redisToken
    ? new Redis({
        url: redisUrl,
        token: redisToken,
      })
    : null;

let hasLoggedRedisFailure = false;

const logRedisFailure = (error: unknown) => {
  if (hasLoggedRedisFailure) return;

  hasLoggedRedisFailure = true;
  console.error("Redis unavailable, falling back to database-only mode.", error);
};

export const redis = {
  async get<T>(key: string) {
    if (!redisClient) return null;

    try {
      return await redisClient.get<T>(key);
    } catch (error) {
      logRedisFailure(error);
      return null;
    }
  },

  async set<T>(
    key: string,
    value: T,
    options?: Parameters<RedisClient["set"]>[2]
  ) {
    if (!redisClient) return null;

    try {
      return await redisClient.set(key, value, options);
    } catch (error) {
      logRedisFailure(error);
      return null;
    }
  },

  async del(...keys: string[]) {
    if (!redisClient || keys.length === 0) return 0;

    try {
      return await redisClient.del(...keys);
    } catch (error) {
      logRedisFailure(error);
      return 0;
    }
  },
};

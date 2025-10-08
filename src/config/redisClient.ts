import { createClient } from "redis";

const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("connect", () => console.log("Redis connecting..."));
redisClient.on("ready", () => console.log("Redis ready"));
redisClient.on("error", (err) => console.error("Redis Error:", err));
redisClient.on("end", () => console.log("Redis connection closed"));
redisClient.on("reconnecting", () => console.log("Redis reconnecting..."));
redisClient.on("warning", (msg) => console.warn("Redis warning:", msg));

export default redisClient;

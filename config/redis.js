const redis = require("redis");

const client = redis.createClient({ url: process.env.REDIS_URL });

// Listen for connection events
client.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

client.on("connect", () => {
  console.log("Redis client connecting...");
});

client.on("ready", () => {
  console.log("Redis connected successfully");
});

// Connect the client
(async () => {
  try {
    await client.connect();
  } catch (err) {
    console.error("Redis connection failed:", err);
  }
})();

module.exports = client;
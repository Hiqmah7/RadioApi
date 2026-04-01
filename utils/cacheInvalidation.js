const redisClient = require("../config/redis")

module.exports = async () => {
  const keys = await redisClient.keys("stations_*")
  if (keys.length > 0) await redisClient.del(keys)
}
const redisClient = require('../config/redis');

const RATE_LIMITS = {
  run:    { max: 40, windowSec: 3600, message: 'Too many test runs. Try again in an hour.' },
  submit: { max: 20, windowSec: 3600, message: 'Too many submissions. Try again in an hour.' },
};

const submissionRateLimit = (type) => async (req, res, next) => {
  try {
    const userId = req.result._id;
    const config = RATE_LIMITS[type];
    if (!config) return next();

    const hourKey = new Date().toISOString().slice(0, 13); // YYYY-MM-DDTHH
    const key = `judge0:${type}:${userId}:${hourKey}`;

    const count = await redisClient.incr(key);
    if (count === 1) await redisClient.expire(key, config.windowSec);

    res.setHeader('X-RateLimit-Limit', config.max);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, config.max - count));

    if (count > config.max) {
      const ttl = await redisClient.ttl(key);
      res.setHeader('Retry-After', ttl);
      return res.status(429).json({
        error: config.message,
        retryAfterSeconds: ttl,
      });
    }

    next();
  } catch (err) {
    // Fail open — don't lock users out if Redis is down
    console.error('Rate limit check failed:', err.message);
    next();
  }
};

module.exports = { submissionRateLimit };
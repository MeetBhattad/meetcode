const path = require('path');

// 🔑 Load .env directly from this file, regardless of load order
const envPath = path.resolve(__dirname, '../../.env');
require('dotenv').config({ path: envPath });

const { createClient } = require('redis');

let url = process.env.REDIS_URL;

if (!url) {
  const { REDIS_HOST, REDIS_PORT, REDIS_PASS } = process.env;
  if (!REDIS_HOST || !REDIS_PORT || !REDIS_PASS) {
    console.error('\n❌ Redis env vars missing!');
    console.error('   .env path checked:', envPath);
    console.error('   File exists:', fs.existsSync(envPath));
    console.error('   REDIS_HOST:', REDIS_HOST);
    console.error('   REDIS_PORT:', REDIS_PORT);
    console.error('   REDIS_PASS set:', !!REDIS_PASS);
    process.exit(1);
  }
  url = `rediss://default:${encodeURIComponent(REDIS_PASS)}@${REDIS_HOST}:${REDIS_PORT}`;
}

const redisClient = createClient({
  url,
  socket: {
    tls: {
      servername: new URL(url).hostname,
      rejectUnauthorized: false,
    },
    connectTimeout: 15000,
    keepAlive: true,
    keepAliveInitialDelay: 30000,
    reconnectStrategy: (retries) => {
      if (retries > 10) return new Error('Redis reconnect failed');
      return Math.min(retries * 500, 5000);
    },
  },
  pingInterval: 4 * 60 * 1000,
});

redisClient.on('error', (err) => console.error('Redis error:', err.message));
redisClient.on('reconnecting', () => console.log('Redis reconnecting…'));
redisClient.on('ready', () => console.log('Redis connected'));

module.exports = redisClient;
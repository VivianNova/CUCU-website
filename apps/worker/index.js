import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL, { maxRetriesPerRequest: null });

redis.on('ready', () => console.log('worker ready'));
redis.on('error', (err) => console.error('Redis error:', err.message));

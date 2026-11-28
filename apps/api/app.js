import express from 'express';
import mongoose from 'mongoose';
import redis from './redis.js';

const app = express();

app.get('/health', async (req, res) => {
  const mongoUp = mongoose.connection.readyState === 1;

  let redisUp = false;
  try {
    const reply = await Promise.race([
      redis.ping(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 2000)),
    ]);
    redisUp = reply === 'PONG';
  } catch {
    redisUp = false;
  }

  const ok = mongoUp && redisUp;
  res.status(ok ? 200 : 503).json({
    status: ok ? 'ok' : 'degraded',
    mongo: mongoUp ? 'up' : 'down',
    redis: redisUp ? 'up' : 'down',
  });
});

export default app;

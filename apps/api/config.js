import dotenv from 'dotenv';

dotenv.config({ path: '../../.env' });

const required = ['NODE_ENV', 'PORT', 'MONGO_URI', 'REDIS_URL'];
for (const name of required) {
  if (!process.env[name]) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
}

export default {
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  REDIS_URL: process.env.REDIS_URL,
};

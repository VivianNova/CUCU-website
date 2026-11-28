import mongoose from 'mongoose';
import config from './config.js';
import app from './app.js';

await mongoose.connect(config.MONGO_URI);
app.listen(config.PORT, () => console.log(`API listening on port ${config.PORT}`));

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import routes from './src/routes/index.js';
import { config } from './src/config/app.config.js';
import { notFound, errorHandler } from './src/middlewares/errorHandler.js';

const app = express();
const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');

app.use(cors());
app.use(express.json());

app.use(express.static(publicDir));
app.use('/uploads', express.static(config.uploadDir));
app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
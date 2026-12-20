import { rateLimit } from 'express-rate-limit';
import { config } from '../config/app.config.js';
import { sendError } from '../utils/response.js';

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: config.rateLimitMax,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (req, res) =>
    sendError(res, 'Terlalu banyak percobaan. Coba lagi dalam 15 menit.', 429),
});

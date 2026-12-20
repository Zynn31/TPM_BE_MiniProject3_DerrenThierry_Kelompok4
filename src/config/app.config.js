import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const port = process.env.PORT || 5000;

export const config = {
  port,
  baseUrl: process.env.BASE_URL || `http://localhost:${port}`,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 10,
  uploadDir: path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'uploads'),
  maxFileSizeMb: Number(process.env.MAX_FILE_SIZE_MB) || 2,
  mail: {
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 2525,
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
    from: process.env.MAIL_FROM || 'Tagihin <no-reply@tagihin.test>',
  },
};

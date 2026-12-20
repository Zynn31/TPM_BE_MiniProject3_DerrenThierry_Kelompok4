import jwt from 'jsonwebtoken';
import { config } from '../config/app.config.js';
import { HttpError } from './errorHandler.js';

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Token tidak ditemukan. Gunakan header Authorization: Bearer <token>.'));
  }

  const token = header.slice(7).trim();
  if (!token) {
    return next(new HttpError(401, 'Token tidak ditemukan. Gunakan header Authorization: Bearer <token>.'));
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    req.user = { id: payload.id, email: payload.email };
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return next(new HttpError(401, 'Token sudah kedaluwarsa. Silakan login kembali.'));
    }
    next(new HttpError(401, 'Token tidak valid.'));
  }
};

import multer from 'multer';
import crypto from 'node:crypto';
import { config } from './app.config.js';
import { HttpError } from '../middlewares/errorHandler.js';

const EKSTENSI = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, config.uploadDir),
  filename: (req, file, cb) => {
    const unik = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}`;
    cb(null, `${unik}${EKSTENSI[file.mimetype]}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (EKSTENSI[file.mimetype]) return cb(null, true);
  cb(new HttpError(400, 'Validasi gagal.', { gambar: 'Gambar harus berformat JPG, PNG, atau WebP.' }));
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: config.maxFileSizeMb * 1024 * 1024, files: 1 },
});

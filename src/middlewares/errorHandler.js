import multer from 'multer';
import { sendError } from '../utils/response.js';
import { hapusFile } from '../utils/file.js';

export class HttpError extends Error {
  constructor(status, message, errors = null) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export const notFound = (req, res) =>
  sendError(res, `Rute ${req.method} ${req.originalUrl} tidak ditemukan.`, 404);

export const errorHandler = async (err, req, res, next) => {
  if (req.file) await hapusFile(req.file.filename);

  if (err instanceof HttpError) {
    return sendError(res, err.message, err.status, err.errors);
  }
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return sendError(res, 'Ukuran gambar terlalu besar.', 413, { gambar: 'Ukuran gambar melebihi batas.' });
    }
    return sendError(res, `Upload gagal: ${err.message}`, 400);
  }
  if (err.type === 'entity.parse.failed') {
    return sendError(res, 'Format JSON tidak valid.', 400);
  }
  if (err.code === 'P2025') return sendError(res, 'Data tidak ditemukan.', 404);
  if (err.code === 'P2002') return sendError(res, 'Data dengan nilai tersebut sudah ada.', 400);
  if (err.code === 'P2003') return sendError(res, 'Data masih berelasi atau relasinya tidak valid.', 400);

  console.error(err);
  return sendError(res, 'Terjadi kesalahan pada server.', 500);
};

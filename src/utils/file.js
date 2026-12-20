import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config/app.config.js';

export const hapusFile = async (namaFile) => {
  if (!namaFile) return;
  try {
    await fs.unlink(path.join(config.uploadDir, path.basename(namaFile)));
  } catch (err) {
    if (err.code !== 'ENOENT') console.error('Gagal menghapus file:', err.message);
  }
};

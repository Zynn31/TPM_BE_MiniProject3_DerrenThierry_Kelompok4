import { upload } from '../config/multer.js';

export const uploadGambar = upload.single('gambar');

import { Router } from 'express';
import { prisma } from '../utils/prismaClient.js';
import { sendSuccess } from '../utils/response.js';
import authRoutes from './authRoutes.js';
import categoryRoutes from './categoryRoutes.js';
import tagihanRoutes from './tagihanRoutes.js';

const router = Router();

router.get('/health', async (req, res, next) => {
  try {
    const kategori = await prisma.category.count();
    const tagihan = await prisma.tagihan.count();
    sendSuccess(res, { kategori, tagihan }, 'Server dan database aktif.');
  } catch (err) {
    next(err);
  }
});

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/tagihan', tagihanRoutes);

export default router;
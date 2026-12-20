import { prisma } from '../utils/prismaClient.js';
import { sendSuccess } from '../utils/response.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const getAll = async (req, res, next) => {
  try {
    const data = await prisma.category.findMany({
      orderBy: { id: 'asc' },
      include: { _count: { select: { tagihan: { where: { userId: req.user.id } } } } },
    });
    sendSuccess(res, data, 'Daftar kategori.');
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const data = await prisma.category.findUnique({
      where: { id: req.id },
      include: { tagihan: { where: { userId: req.user.id } } },
    });
    if (!data) throw new HttpError(404, 'Kategori tidak ditemukan.');
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const data = await prisma.category.create({ data: req.data });
    sendSuccess(res, data, 'Kategori ditambahkan.', 201);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const data = await prisma.category.update({
      where: { id: req.id },
      data: req.data,
    });
    sendSuccess(res, data, 'Kategori diperbarui.');
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    const dipakai = await prisma.tagihan.count({ where: { categoryId: req.id } });
    if (dipakai > 0) {
      throw new HttpError(400, `Kategori masih dipakai ${dipakai} tagihan.`);
    }
    await prisma.category.delete({ where: { id: req.id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
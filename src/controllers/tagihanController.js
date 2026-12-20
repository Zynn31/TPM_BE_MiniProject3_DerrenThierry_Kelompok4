import { prisma } from '../utils/prismaClient.js';
import { sendSuccess } from '../utils/response.js';
import { HttpError } from '../middlewares/errorHandler.js';
import { hapusFile } from '../utils/file.js';
import { config } from '../config/app.config.js';

const include = { category: true };

const toDto = ({ category, ...t }) => ({
  ...t,
  kategori: category.nama,
  gambarUrl: t.gambar ? `${config.baseUrl}/uploads/${t.gambar}` : null,
});

const buildData = ({ kategori, ...rest }) => ({
  ...rest,
  category: {
    connectOrCreate: { where: { nama: kategori }, create: { nama: kategori } },
  },
});

const ambilMilik = async (id, userId) => {
  const tagihan = await prisma.tagihan.findUnique({ where: { id }, include });
  if (!tagihan) throw new HttpError(404, 'Tagihan tidak ditemukan.');
  if (tagihan.userId !== userId) {
    throw new HttpError(403, 'Anda tidak berhak mengakses tagihan ini.');
  }
  return tagihan;
};

export const getAll = async (req, res, next) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const data = await prisma.tagihan.findMany({
      where: {
        userId: req.user.id,
        ...(search && { nama: { contains: search } }),
      },
      orderBy: { id: 'asc' },
      include,
    });
    sendSuccess(res, data.map(toDto), 'Daftar tagihan.');
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const data = await ambilMilik(req.id, req.user.id);
    sendSuccess(res, toDto(data));
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const data = await prisma.tagihan.create({
      data: {
        ...buildData(req.data),
        gambar: req.file ? req.file.filename : null,
        user: { connect: { id: req.user.id } },
      },
      include,
    });
    sendSuccess(res, toDto(data), 'Tagihan ditambahkan.', 201);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const lama = await ambilMilik(req.id, req.user.id);
    const data = await prisma.tagihan.update({
      where: { id: req.id },
      data: {
        ...buildData(req.data),
        ...(req.file && { gambar: req.file.filename }),
      },
      include,
    });
    if (req.file) await hapusFile(lama.gambar);
    sendSuccess(res, toDto(data), 'Tagihan diperbarui.');
  } catch (err) {
    next(err);
  }
};

export const setLunas = async (req, res, next) => {
  try {
    await ambilMilik(req.id, req.user.id);
    const data = await prisma.tagihan.update({
      where: { id: req.id },
      data: { lunas: req.data.lunas },
      include,
    });
    sendSuccess(res, toDto(data), 'Status lunas diperbarui.');
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    const lama = await ambilMilik(req.id, req.user.id);
    await prisma.tagihan.delete({ where: { id: req.id } });
    await hapusFile(lama.gambar);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

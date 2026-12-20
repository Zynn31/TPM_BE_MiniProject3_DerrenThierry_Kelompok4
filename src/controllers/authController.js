import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../utils/prismaClient.js';
import { sendSuccess } from '../utils/response.js';
import { HttpError } from '../middlewares/errorHandler.js';
import { config } from '../config/app.config.js';
import { kirimEmailSelamatDatang } from '../config/mailer.js';

const publicUser = { id: true, email: true, nama: true, createdAt: true };

export const register = async (req, res, next) => {
  try {
    const { email, nama, password } = req.data;

    const sudahAda = await prisma.user.findUnique({ where: { email } });
    if (sudahAda) throw new HttpError(409, 'Email sudah terdaftar.');

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, nama, password: hashed },
      select: publicUser,
    });

    kirimEmailSelamatDatang(user).catch(() => {});

    sendSuccess(res, user, 'Registrasi berhasil.', 201);
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.data;

    const user = await prisma.user.findUnique({ where: { email } });
    const cocok = user ? await bcrypt.compare(password, user.password) : false;
    if (!cocok) throw new HttpError(401, 'Email atau password salah.');

    const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });

    sendSuccess(
      res,
      { token, user: { id: user.id, email: user.email, nama: user.nama } },
      'Login berhasil.',
    );
  } catch (err) {
    next(err);
  }
};

export const me = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: publicUser });
    if (!user) throw new HttpError(401, 'Pengguna tidak ditemukan.');
    sendSuccess(res, user, 'Profil pengguna.');
  } catch (err) {
    next(err);
  }
};

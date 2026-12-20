import { HttpError } from './errorHandler.js';

export const validateId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return next(new HttpError(400, 'ID harus berupa angka bulat positif.'));
  }
  req.id = id;
  next();
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateRegister = (req, res, next) => {
  const b = req.body ?? {};
  const errors = {};

  const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
  const nama = typeof b.nama === 'string' ? b.nama.trim() : '';
  const password = typeof b.password === 'string' ? b.password : '';

  if (!EMAIL_RE.test(email) || email.length > 191) errors.email = 'Email tidak valid.';
  if (password.length < 6 || password.length > 72) errors.password = 'Password harus 6 sampai 72 karakter.';
  if (nama.length > 100) errors.nama = 'Nama maksimal 100 karakter.';

  if (Object.keys(errors).length > 0) {
    return next(new HttpError(400, 'Validasi gagal.', errors));
  }

  req.data = { email, nama, password };
  next();
};

export const validateLogin = (req, res, next) => {
  const b = req.body ?? {};
  const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
  const password = typeof b.password === 'string' ? b.password : '';
  const errors = {};

  if (email === '') errors.email = 'Email wajib diisi.';
  if (password === '') errors.password = 'Password wajib diisi.';

  if (Object.keys(errors).length > 0) {
    return next(new HttpError(400, 'Validasi gagal.', errors));
  }

  req.data = { email, password };
  next();
};

export const validateCategory = (req, res, next) => {
  const nama = req.body?.nama;
  if (typeof nama !== 'string' || nama.trim().length < 2) {
    return next(
      new HttpError(400, 'Validasi gagal.', { nama: 'Nama kategori minimal 2 karakter.' }),
    );
  }
  req.data = { nama: nama.trim() };
  next();
};

const SIKLUS = ['Harian', 'Bulanan', 'Tahunan'];

export const validateTagihan = (req, res, next) => {
  const b = req.body ?? {};
  const errors = {};

  const nama = typeof b.nama === 'string' ? b.nama.trim() : '';
  const kategori = typeof b.kategori === 'string' ? b.kategori.trim() : '';
  const catatan = typeof b.catatan === 'string' ? b.catatan.trim() : '';
  const nominal = Number(b.nominal);
  const hari = Number(b.hari);
  const bulan = Number(b.bulan);
  const tahun = Number(b.tahun);

  if (nama.length < 2) errors.nama = 'Nama layanan minimal 2 karakter.';
  if (kategori === '') errors.kategori = 'Kategori wajib diisi.';
  if (!Number.isInteger(nominal) || nominal < 1000) errors.nominal = 'Nominal minimal Rp1.000.';
  if (!SIKLUS.includes(b.siklus)) errors.siklus = 'Siklus harus Harian, Bulanan, atau Tahunan.';

  const rentangOk =
    Number.isInteger(hari) && hari >= 1 && hari <= 31 &&
    Number.isInteger(bulan) && bulan >= 1 && bulan <= 12 &&
    Number.isInteger(tahun) && tahun >= 2000 && tahun <= 2100;
  if (!rentangOk) {
    errors.tanggal = 'Isi hari (1-31), bulan, dan tahun (2000-2100).';
  } else {
    const d = new Date(tahun, bulan - 1, hari);
    if (d.getMonth() !== bulan - 1 || d.getDate() !== hari) {
      errors.tanggal = 'Tanggal tidak ada di kalender.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return next(new HttpError(400, 'Validasi gagal.', errors));
  }

  req.data = { nama, kategori, nominal, siklus: b.siklus, hari, bulan, tahun, catatan };
  next();
};

export const validateLunas = (req, res, next) => {
  if (typeof req.body?.lunas !== 'boolean') {
    return next(new HttpError(400, 'Validasi gagal.', { lunas: 'lunas harus true atau false.' }));
  }
  req.data = { lunas: req.body.lunas };
  next();
};

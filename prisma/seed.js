import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const pengguna = [
  { email: 'demo@tagihin.test', nama: 'Demo User', password: 'password123' },
  { email: 'budi@tagihin.test', nama: 'Budi', password: 'password123' },
];

const kategori = ['Hiburan', 'Musik', 'Produktivitas', 'Kos dan rumah', 'Transportasi'];

const tagihan = [
  { nama: 'Netflix', kategori: 'Hiburan', nominal: 186000, siklus: 'Bulanan', hari: 15, bulan: 12, tahun: 2026, catatan: 'Patungan 4 orang.', lunas: true },
  { nama: 'Disney+ Hotstar', kategori: 'Hiburan', nominal: 39000, siklus: 'Bulanan', hari: 3, bulan: 12, tahun: 2026, catatan: '', lunas: false },
  { nama: 'Vidio', kategori: 'Hiburan', nominal: 29000, siklus: 'Bulanan', hari: 8, bulan: 12, tahun: 2026, catatan: '', lunas: true },
  { nama: 'WeTV VIP', kategori: 'Hiburan', nominal: 35000, siklus: 'Bulanan', hari: 22, bulan: 12, tahun: 2026, catatan: '', lunas: false },
  { nama: 'YouTube Premium', kategori: 'Hiburan', nominal: 59000, siklus: 'Bulanan', hari: 11, bulan: 12, tahun: 2026, catatan: 'Paket keluarga.', lunas: true },
  { nama: 'Spotify', kategori: 'Musik', nominal: 55000, siklus: 'Bulanan', hari: 20, bulan: 12, tahun: 2026, catatan: '', lunas: false },
  { nama: 'Apple Music', kategori: 'Musik', nominal: 54990, siklus: 'Bulanan', hari: 5, bulan: 12, tahun: 2026, catatan: '', lunas: true },
  { nama: 'JOOX VIP', kategori: 'Musik', nominal: 29000, siklus: 'Bulanan', hari: 27, bulan: 12, tahun: 2026, catatan: '', lunas: false },
  { nama: 'Notion Plus', kategori: 'Produktivitas', nominal: 120000, siklus: 'Bulanan', hari: 1, bulan: 1, tahun: 2027, catatan: '', lunas: false },
  { nama: 'ChatGPT Plus', kategori: 'Produktivitas', nominal: 320000, siklus: 'Bulanan', hari: 14, bulan: 12, tahun: 2026, catatan: '', lunas: true },
  { nama: 'Google One 200GB', kategori: 'Produktivitas', nominal: 45000, siklus: 'Bulanan', hari: 9, bulan: 12, tahun: 2026, catatan: '', lunas: true },
  { nama: 'Canva Pro', kategori: 'Produktivitas', nominal: 899000, siklus: 'Tahunan', hari: 18, bulan: 3, tahun: 2027, catatan: 'Untuk tugas kuliah.', lunas: false },
  { nama: 'Domain portofolio', kategori: 'Produktivitas', nominal: 150000, siklus: 'Tahunan', hari: 30, bulan: 6, tahun: 2027, catatan: '.com', lunas: false },
  { nama: 'Microsoft 365', kategori: 'Produktivitas', nominal: 899000, siklus: 'Tahunan', hari: 2, bulan: 8, tahun: 2027, catatan: '', lunas: true },
  { nama: 'Kos', kategori: 'Kos dan rumah', nominal: 1500000, siklus: 'Bulanan', hari: 1, bulan: 1, tahun: 2027, catatan: 'Transfer ke ibu kos.', lunas: false },
  { nama: 'Listrik', kategori: 'Kos dan rumah', nominal: 250000, siklus: 'Bulanan', hari: 20, bulan: 12, tahun: 2026, catatan: 'Token.', lunas: false },
  { nama: 'Internet IndiHome', kategori: 'Kos dan rumah', nominal: 375000, siklus: 'Bulanan', hari: 10, bulan: 12, tahun: 2026, catatan: '', lunas: true },
  { nama: 'Air PAM', kategori: 'Kos dan rumah', nominal: 85000, siklus: 'Bulanan', hari: 25, bulan: 12, tahun: 2026, catatan: '', lunas: false },
  { nama: 'Galon air', kategori: 'Kos dan rumah', nominal: 20000, siklus: 'Harian', hari: 13, bulan: 12, tahun: 2026, catatan: 'Beli sesuai kebutuhan.', lunas: false },
  { nama: 'Top up KRL', kategori: 'Transportasi', nominal: 100000, siklus: 'Bulanan', hari: 16, bulan: 12, tahun: 2026, catatan: '', lunas: true },
  { nama: 'Parkir kampus', kategori: 'Transportasi', nominal: 5000, siklus: 'Harian', hari: 13, bulan: 12, tahun: 2026, catatan: '', lunas: false },
  { nama: 'Pajak motor', kategori: 'Transportasi', nominal: 450000, siklus: 'Tahunan', hari: 12, bulan: 9, tahun: 2027, catatan: '', lunas: false },
];

async function main() {

  await prisma.tagihan.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();


  const idUser = {};
  for (const { password, ...data } of pengguna) {
    const u = await prisma.user.create({
      data: { ...data, password: await bcrypt.hash(password, 10) },
    });
    idUser[data.email] = u.id;
  }

  const idKategori = {};
  for (const nama of kategori) {
    const c = await prisma.category.create({ data: { nama } });
    idKategori[nama] = c.id;
  }

  for (const { kategori: namaKategori, ...data } of tagihan) {
    await prisma.tagihan.create({
      data: {
        ...data,
        categoryId: idKategori[namaKategori],
        userId: idUser['demo@tagihin.test'],
      },
    });
  }

  await prisma.tagihan.create({
    data: {
      nama: 'Langganan Budi',
      nominal: 50000,
      siklus: 'Bulanan',
      hari: 5,
      bulan: 1,
      tahun: 2027,
      categoryId: idKategori['Hiburan'],
      userId: idUser['budi@tagihin.test'],
    },
  });

  console.log(`Seed selesai: ${pengguna.length} pengguna, ${kategori.length} kategori, ${tagihan.length + 1} tagihan.`);
  console.log('Login demo: demo@tagihin.test / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
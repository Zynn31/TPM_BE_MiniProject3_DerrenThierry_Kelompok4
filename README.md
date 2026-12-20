# Tagihin – Pelacak Langganan dan Tagihan (Mini Project 3 Back End)

Lanjutan Mini Project 2: REST API Express.js + Prisma + MySQL kini dilengkapi autentikasi JWT, kepemilikan data (ownership), unggah gambar dengan Multer, dan welcome email dengan Nodemailer + Mailtrap.

Nama: Derren Thierry | Kelas: Back-End

## Teknologi
Node.js, Express.js 5, MySQL, Prisma ORM 6, JWT (jsonwebtoken), bcrypt, Multer, Nodemailer (Mailtrap Sandbox), express-rate-limit.

## Model dan Relasi
- `User` (id, email, nama, password, createdAt) memiliki banyak `Tagihan` (1-to-N)
- `Category` (id, nama) memiliki banyak `Tagihan` (1-to-N)
- `Tagihan` (id, nama, nominal, siklus, hari, bulan, tahun, catatan, lunas, gambar, categoryId, userId, createdAt)

## Cara Menjalankan
1. Pastikan Node.js dan MySQL (misalnya XAMPP) sudah terpasang, lalu nyalakan MySQL.
2. Install dependensi:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env`, lalu isi nilainya (DATABASE_URL, JWT_SECRET, kredensial Mailtrap).
4. Buat database dan tabel:
   ```bash
   npx prisma migrate dev
   ```
   Migrasi `add_user_and_gambar` menghapus data tagihan lama karena setiap tagihan sekarang wajib memiliki pemilik.
5. Isi data dummy (2 pengguna, 5 kategori, 23 tagihan):
   ```bash
   npm run seed
   ```
   Akun demo: `demo@tagihin.test` / `password123` (pemilik 22 tagihan) dan `budi@tagihin.test` / `password123`.
6. Jalankan backend di http://localhost:5000:
   ```bash
   npm run dev
   ```
7. Buka http://localhost:5000 di browser. Halaman `login.html` untuk masuk atau daftar, setelah berhasil otomatis pindah ke halaman tagihan (`index.html`). Frontend disajikan langsung oleh backend, jadi tidak perlu menjalankan server terpisah.

## Setup Mailtrap
1. Buat akun di mailtrap.io, buka Email Testing > Inboxes, lalu pilih inbox Sandbox.
2. Di tab SMTP Settings, salin Host, Port, Username, dan Password ke `.env` (`MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`).
3. Daftarkan pengguna baru lewat `/api/auth/register`, lalu cek inbox Mailtrap untuk email selamat datang.

Jika pengiriman email gagal atau konfigurasi kosong, error hanya dicatat di log dan registrasi tetap berhasil.

## Endpoint API
Semua endpoint diawali `/api`. Endpoint bertanda Bearer memerlukan header `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| GET | `/health` | - | Cek server dan database |
| POST | `/auth/register` | - | Registrasi + welcome email (rate limited) |
| POST | `/auth/login` | - | Login, mengembalikan JWT (rate limited) |
| GET | `/auth/me` | Bearer | Profil pengguna yang sedang login |
| GET | `/categories` | Bearer | Daftar kategori (jumlah tagihan milik sendiri) |
| GET | `/categories/:id` | Bearer | Detail kategori beserta tagihan milik sendiri |
| POST | `/categories` | Bearer | Tambah kategori |
| PUT | `/categories/:id` | Bearer | Ubah kategori |
| DELETE | `/categories/:id` | Bearer | Hapus kategori (ditolak bila masih dipakai tagihan) |
| GET | `/tagihan` | Bearer | Daftar tagihan milik sendiri, mendukung `?search=` |
| GET | `/tagihan/:id` | Bearer | Detail tagihan (hanya pemilik, selain itu 403) |
| POST | `/tagihan` | Bearer | Tambah tagihan, JSON atau form-data dengan field `gambar` |
| PUT | `/tagihan/:id` | Bearer | Ubah tagihan (hanya pemilik), bisa mengganti gambar |
| PATCH | `/tagihan/:id/lunas` | Bearer | Ubah status lunas (hanya pemilik) |
| DELETE | `/tagihan/:id` | Bearer | Hapus tagihan beserta gambarnya (hanya pemilik) |

Gambar yang diunggah disajikan di `GET /uploads/<nama-file>`, dan alamat lengkapnya ada di field `gambarUrl`.

Format respons: `{ "success": true/false, "message": "...", "data": ... }`.
Kode status: 200, 201, 204, 400 (input tidak valid), 401 (token hilang, tidak valid, atau kedaluwarsa), 403 (bukan pemilik data), 404, 409 (email sudah terdaftar), 413 (gambar terlalu besar), 429 (terlalu banyak percobaan), 500.

## Fitur Keamanan dan File
- Password di-hash dengan bcrypt, token JWT berlaku sesuai `JWT_EXPIRES_IN`.
- Middleware `authenticate` membedakan token hilang, token tidak valid, dan token kedaluwarsa (semuanya 401 dengan pesan berbeda).
- `/auth/register` dan `/auth/login` dibatasi `RATE_LIMIT_MAX` percobaan per 15 menit per IP.
- Multer hanya menerima JPG, PNG, dan WebP dengan ukuran maksimal `MAX_FILE_SIZE_MB`. File disimpan di folder `uploads/`, nama file disimpan di kolom `gambar`.
- Gambar lama dihapus saat gambar diganti atau tagihan dihapus. File yang baru diunggah otomatis dihapus bila validasi gagal, akses ditolak, atau query database gagal.

## Pengujian API
Import `postman_collection.json` ke Postman, isi variabel collection `jwtSecret` dengan nilai `JWT_SECRET` di `.env`, lalu jalankan dengan Collection Runner secara berurutan. Collection berisi 49 request positif dan negatif untuk alur Register, Login, Protected Route, Upload Gambar, dan Ownership.

Request pada folder "4. Upload Gambar" memerlukan file gambar yang dipilih manual di tab Body (field `gambar`). Untuk request "file bukan gambar", pilih file `.txt` atau `.pdf`.

Setiap proses register/login dihitung oleh rate limiter. Satu kali menjalankan collection memakai 8 request, jadi naikkan `RATE_LIMIT_MAX` di `.env` atau tunggu 15 menit bila terkena 429 saat mengulang.

## Struktur Folder
```
├── prisma/            schema.prisma, migrations/, seed.js
├── public/            frontend (login.html, index.html, css/, src/)
├── src/
│   ├── config/        app.config.js, multer.js, mailer.js
│   ├── controllers/   authController.js, categoryController.js, tagihanController.js
│   ├── middlewares/   authMiddleware.js, upload.js, rateLimiter.js, errorHandler.js, validator.js
│   ├── routes/        index.js, authRoutes.js, categoryRoutes.js, tagihanRoutes.js
│   └── utils/         prismaClient.js, response.js, file.js
├── uploads/           .gitkeep (isi folder tidak ikut di-commit)
├── app.js
├── server.js
├── postman_collection.json
└── .env.example
```

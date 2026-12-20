export const namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const formatRupiah = (angka) => `Rp${angka.toLocaleString('id-ID')}`;
export const formatTanggal = ({ hari, bulan, tahun }) => `${hari} ${namaBulan[bulan - 1]} ${tahun}`;
export const validate = ({ nama, kategori, nominal, hari, bulan, tahun }) => {
  const errors = {};
  if (nama.length < 2) errors.nama = 'Nama layanan minimal 2 karakter.';
  if (kategori === '') errors.kategori = 'Kategori wajib diisi.';
  if (!(nominal >= 1000)) errors.nominal = 'Nominal minimal Rp1.000.';
  if (!(hari >= 1 && hari <= 31) || !bulan || !(tahun >= 2000 && tahun <= 2100)) {
    errors.tanggal = 'Isi hari (1-31), bulan, dan tahun (2000-2100).';
  }
  return errors;
};

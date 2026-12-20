import { formatRupiah, formatTanggal } from '../utils/helpers.js';

const $ = (selector) => document.querySelector(selector);

const el = (tag, teks, kelas) => {
  const node = document.createElement(tag);
  if (teks !== undefined) node.textContent = teks;
  if (kelas) node.className = kelas;
  return node;
};

const buatTombol = (teks, kelas, saatKlik) => {
  const tombol = el('button', teks, kelas);
  tombol.type = 'button';
  tombol.addEventListener('click', saatKlik);
  return tombol;
};

export const renderList = (items, { onEdit, onDelete }) => {
  const list = $('#daftar');
  list.replaceChildren();

  if (items.length === 0) {
    list.append(el('li', 'Belum ada tagihan.', 'kosong'));
    return;
  }

  items.forEach((t) => {
    const li = el('li', undefined, 'item');
    const badge = el('div', t.lunas ? 'Lunas' : 'Belum', t.lunas ? 'badge lunas' : 'badge');

    const isi = el('div');
    const tombolWrap = el('div', undefined, 'btns');
    tombolWrap.append(
      buatTombol('Edit', 'edit', () => onEdit(t.id)),
      buatTombol('Hapus', 'hapus', () => onDelete(t.id)),
    );
    isi.append(el('h3', t.nama));
    if (t.gambarUrl) {
      const gambar = el('img', undefined, 'thumb');
      gambar.src = t.gambarUrl;
      gambar.alt = `Gambar ${t.nama}`;
      isi.append(gambar);
    }
    isi.append(
      el('p', `${formatRupiah(t.nominal)} (${t.siklus}) · ${t.kategori}`),
      el('p', `Tagihan berikutnya ${formatTanggal(t)}`),
    );
    if (t.catatan) isi.append(el('p', t.catatan));
    isi.append(tombolWrap);

    li.append(badge, isi);
    list.append(li);
  });
};

export const renderCek = (items, { onToggle }) => {
  const list = $('#cek-daftar');
  list.replaceChildren();

  items.forEach((t) => {
    const li = el('li', undefined, t.lunas ? 'cek-item lunas' : 'cek-item');
    const label = el('label');
    const kotak = document.createElement('input');
    kotak.type = 'checkbox';
    kotak.checked = t.lunas;
    kotak.addEventListener('change', () => onToggle(t.id));
    label.append(kotak, el('span', t.nama), el('span', formatRupiah(t.nominal), 'nominal'));
    li.append(label);
    list.append(li);
  });
};

export const renderRingkasan = ({ total, sudah, kurang }) => {
  $('#ringkasan').textContent = `Total tagihan ${formatRupiah(total)}`;
  $('#cek-ringkasan').replaceChildren(
    el('p', `Total tagihan ${formatRupiah(total)}`),
    el('p', `Sudah dibayar ${formatRupiah(sudah)}`),
    el('p', `Masih kurang ${formatRupiah(kurang)}`, 'kurang'),
  );
};

export const showErrors = (errors = {}) => {
  document.querySelectorAll('.error').forEach((small) => {
    small.textContent = errors[small.dataset.for] ?? '';
  });
};

export const setStatus = (pesan, isError = false) => {
  const status = $('#status-msg');
  status.textContent = pesan;
  status.className = isError ? 'err' : '';
};

export const tampilkanUser = (user) => {
  $('#user-email').textContent = user?.nama || user?.email || '';
};

export const getGambar = () => $('#gambar').files[0] ?? null;

export const setBusy = (sibuk) => { $('#simpan').disabled = sibuk; };

export const getFormData = () => ({
  id: $('#id').value ? Number($('#id').value) : null,
  nama: $('#nama').value.trim(),
  kategori: $('#kategori').value.trim(),
  nominal: Number($('#nominal').value),
  siklus: document.querySelector('input[name="siklus"]:checked').value,
  hari: Number($('#hari').value),
  bulan: Number($('#bulan').value),
  tahun: Number($('#tahun').value),
  catatan: $('#catatan').value.trim(),
});

export const fillForm = (t) => {
  $('#id').value = t.id;
  $('#nama').value = t.nama;
  $('#kategori').value = t.kategori;
  $('#nominal').value = t.nominal;
  document.querySelector(`input[name="siklus"][value="${t.siklus}"]`).checked = true;
  $('#hari').value = t.hari;
  $('#bulan').value = t.bulan;
  $('#tahun').value = t.tahun;
  $('#catatan').value = t.catatan;
  $('#gambar').value = '';
  $('#form-title').textContent = 'Edit tagihan';
  $('#batal').hidden = false;
};

export const resetForm = () => {
  $('#tagihan-form').reset();
  $('#id').value = '';
  $('#form-title').textContent = 'Tambah tagihan';
  $('#batal').hidden = true;
  showErrors();
};

import * as state from './data/state.js';
import * as api from './utils/api.js';
import { validate } from './utils/helpers.js';
import {
  renderList, renderCek, renderRingkasan, showErrors, setStatus, setBusy, getFormData, fillForm, resetForm,
  tampilkanUser, getGambar,
} from './ui/render.js';

const tampilkan = () => {
  const kataCari = document.querySelector('#cari').value;
  renderList(state.search(kataCari), { onEdit: handleEdit, onDelete: handleHapus });
  renderCek(state.getAll(), { onToggle: handleLunas });
  renderRingkasan(state.hitungTotal());
};

const muatData = async () => {
  state.setAll(await api.getTagihan());
  tampilkan();
};

function handleEdit(id) {
  fillForm(state.findById(id));
}

async function handleHapus(id) {
  if (!window.confirm('Hapus tagihan ini?')) return;
  try {
    setStatus('Menghapus...');
    await api.deleteTagihan(id);
    await muatData();
    setStatus('Tagihan dihapus.');
  } catch (error) {
    setStatus(error.message, true);
  }
}

async function handleLunas(id) {
  const t = state.findById(id);
  try {
    setStatus('Memperbarui status...');
    await api.setLunas(id, !t.lunas);
    await muatData();
    setStatus('');
  } catch (error) {
    setStatus(error.message, true);
    tampilkan();
  }
}

const handleSimpan = async (event) => {
  event.preventDefault();
  const { id, ...data } = getFormData();

  const errors = validate(data);
  showErrors(errors);
  if (Object.keys(errors).length > 0) {
    setStatus('Periksa kembali isian formulir.', true);
    return;
  }

  setBusy(true);
  setStatus('Menyimpan...');
  try {
    if (id) {
      await api.updateTagihan(id, data, getGambar());
    } else {
      await api.createTagihan(data, getGambar());
    }
    await muatData();
    setStatus(id ? 'Tagihan diperbarui.' : 'Tagihan ditambahkan.');
    resetForm();
  } catch (error) {
    if (error.errors) showErrors(error.errors);
    setStatus(error.message, true);
  } finally {
    setBusy(false);
  }
};

const keHalamanLogin = (query = '') => window.location.replace(`login.html${query}`);

const keluar = () => {
  api.hapusSesi();
  keHalamanLogin();
};

const mulai = async () => {
  if (!api.getToken()) {
    keHalamanLogin();
    return;
  }

  document.querySelector('#tagihan-form').addEventListener('submit', handleSimpan);
  document.querySelector('#btn-logout').addEventListener('click', keluar);
  document.querySelector('#cari').addEventListener('input', tampilkan);
  document.querySelector('#batal').addEventListener('click', () => {
    resetForm();
    setStatus('');
  });
  window.addEventListener('sesi-habis', () => {
    api.hapusSesi();
    keHalamanLogin('?sesi=habis');
  });

  const panel = document.querySelector('#cek');
  const tombolCek = document.querySelector('#btn-cek');
  tombolCek.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    tombolCek.textContent = panel.hidden ? 'Cek nominal' : 'Tutup cek nominal';
  });

  tampilkanUser(api.getUser());
  setStatus('Memuat data...');
  try {
    await muatData();
    setStatus('');
  } catch (error) {
    if (error.status !== 401) setStatus(`Gagal memuat data: ${error.message}`, true);
    tampilkan();
  }
};

mulai();

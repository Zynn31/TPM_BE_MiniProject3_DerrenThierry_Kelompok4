const BASE_URL = 'http://localhost:5000/api';
const TOKEN_KEY = 'tagihin_token';
const USER_KEY = 'tagihin_user';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

const simpanSesi = ({ token, user }) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const hapusSesi = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

const request = async (path, { method = 'GET', body, form } = {}) => {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body) headers['Content-Type'] = 'application/json';

  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: form ?? (body ? JSON.stringify(body) : undefined),
    });
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.');
  }

  if (res.status === 204) return null;

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(json?.message ?? `Permintaan gagal (${res.status}).`);
    error.errors = json?.errors ?? null;
    error.status = res.status;
    if (res.status === 401 && token) window.dispatchEvent(new Event('sesi-habis'));
    throw error;
  }
  return json.data;
};

const toFormData = (data, file) => {
  const form = new FormData();
  Object.entries(data).forEach(([key, value]) => form.append(key, value));
  if (file) form.append('gambar', file);
  return form;
};

export const register = (data) => request('/auth/register', { method: 'POST', body: data });

export const login = async (data) => {
  const hasil = await request('/auth/login', { method: 'POST', body: data });
  simpanSesi(hasil);
  return hasil.user;
};

export const getTagihan = () => request('/tagihan');
export const createTagihan = (data, file) =>
  request('/tagihan', { method: 'POST', form: toFormData(data, file) });
export const updateTagihan = (id, data, file) =>
  request(`/tagihan/${id}`, { method: 'PUT', form: toFormData(data, file) });
export const setLunas = (id, lunas) => request(`/tagihan/${id}/lunas`, { method: 'PATCH', body: { lunas } });
export const deleteTagihan = (id) => request(`/tagihan/${id}`, { method: 'DELETE' });

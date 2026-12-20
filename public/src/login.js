import * as api from './utils/api.js';
import { getAuthData, setAuthStatus, showAuthErrors } from './ui/auth.js';

const keHalamanTagihan = () => window.location.replace('index.html');

const handleLogin = async (event) => {
  event.preventDefault();
  const { email, password } = getAuthData();
  showAuthErrors();
  setAuthStatus('Memproses...');
  try {
    await api.login({ email, password });
    keHalamanTagihan();
  } catch (error) {
    showAuthErrors(error.errors ?? {});
    setAuthStatus(error.message, true);
  }
};

const handleRegister = async () => {
  const data = getAuthData();
  showAuthErrors();
  setAuthStatus('Memproses...');
  try {
    await api.register(data);
    setAuthStatus('Registrasi berhasil. Silakan klik Masuk.');
  } catch (error) {
    showAuthErrors(error.errors ?? {});
    setAuthStatus(error.message, true);
  }
};

const mulai = () => {
  if (api.getToken()) {
    keHalamanTagihan();
    return;
  }
  document.querySelector('#auth-form').addEventListener('submit', handleLogin);
  document.querySelector('#btn-register').addEventListener('click', handleRegister);
  if (new URLSearchParams(window.location.search).get('sesi') === 'habis') {
    setAuthStatus('Sesi berakhir. Silakan masuk kembali.', true);
  }
};

mulai();

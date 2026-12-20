const $ = (selector) => document.querySelector(selector);

export const getAuthData = () => ({
  nama: $('#auth-nama').value.trim(),
  email: $('#auth-email').value.trim(),
  password: $('#auth-password').value,
});

export const setAuthStatus = (pesan, isError = false) => {
  const status = $('#auth-status');
  status.textContent = pesan;
  status.className = isError ? 'err' : '';
};

export const showAuthErrors = (errors = {}) => {
  document.querySelectorAll('#auth-form .error').forEach((small) => {
    small.textContent = errors[small.dataset.for] ?? '';
  });
};

import nodemailer from 'nodemailer';
import { config } from './app.config.js';

const transporter = nodemailer.createTransport({
  host: config.mail.host,
  port: config.mail.port,
  auth: { user: config.mail.user, pass: config.mail.pass },
  connectionTimeout: 5000,
  greetingTimeout: 5000,
  socketTimeout: 5000,
});

const escapeHtml = (teks) =>
  String(teks).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const kirimEmailSelamatDatang = async (user) => {
  if (!config.mail.host || !config.mail.user || !config.mail.pass) {
    console.warn('Konfigurasi Mailtrap belum lengkap, email selamat datang dilewati.');
    return false;
  }
  const sapaan = user.nama || user.email;
  try {
    await transporter.sendMail({
      from: config.mail.from,
      to: user.email,
      subject: 'Selamat datang di Tagihin',
      text: `Halo ${sapaan}, akunmu berhasil dibuat. Mulai catat langganan dan tagihanmu di Tagihin.`,
      html: `<h2>Halo ${escapeHtml(sapaan)}!</h2><p>Akunmu berhasil dibuat. Mulai catat langganan dan tagihanmu di <b>Tagihin</b>.</p>`,
    });
    return true;
  } catch (err) {
    console.error('Gagal mengirim email selamat datang:', err.message);
    return false;
  }
};

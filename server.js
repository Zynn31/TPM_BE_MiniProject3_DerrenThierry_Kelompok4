import app from './app.js';
import { config } from './src/config/app.config.js';

if (!config.jwtSecret) {
  console.error('JWT_SECRET belum diatur di file .env');
  process.exit(1);
}

app.listen(config.port, (err) => {
  if (err) {
    console.error(`Gagal menjalankan server di port ${config.port}:`, err.message);
    process.exit(1);
  }
  console.log(`Server berjalan di http://localhost:${config.port}`);
});

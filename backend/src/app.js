import express from 'express';
import cors from 'cors';
import path from 'path';
import routes from './routes/index.js';
import { UPLOAD_DIR } from './config/upload.js';

const app = express();

const origenesPermitidos = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origenesPermitidos.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(UPLOAD_DIR));
app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

app.use((err, req, res, _next) => {
  if (res.headersSent) return;
  console.error(err);
  res.status(500).json({
    mensaje: err.message || 'Error interno del servidor',
  });
});

export default app;

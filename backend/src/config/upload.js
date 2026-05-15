import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const MIME_PERMITIDOS = {
  'image/jpeg': 'imagen',
  'image/jpg': 'imagen',
  'image/pjpeg': 'imagen',
  'image/png': 'imagen',
  'image/gif': 'imagen',
  'image/webp': 'imagen',
  'image/heic': 'imagen',
  'image/heif': 'imagen',
  'video/mp4': 'video',
  'video/webm': 'video',
  'video/quicktime': 'video',
  'video/3gpp': 'video',
  'video/3gp': 'video',
  'video/x-msvideo': 'video',
  'audio/mpeg': 'audio',
  'audio/mp3': 'audio',
  'audio/wav': 'audio',
  'audio/x-wav': 'audio',
  'audio/wave': 'audio',
  'audio/ogg': 'audio',
  'audio/webm': 'audio',
  'audio/mp4': 'audio',
  'audio/x-m4a': 'audio',
  'audio/m4a': 'audio',
};

const EXT_PERMITIDAS = {
  '.jpg': 'imagen',
  '.jpeg': 'imagen',
  '.png': 'imagen',
  '.gif': 'imagen',
  '.webp': 'imagen',
  '.heic': 'imagen',
  '.heif': 'imagen',
  '.mp4': 'video',
  '.webm': 'video',
  '.mov': 'video',
  '.3gp': 'video',
  '.avi': 'video',
  '.mp3': 'audio',
  '.wav': 'audio',
  '.ogg': 'audio',
  '.m4a': 'audio',
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '';
    const nombre = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, nombre);
  },
});

function tipoDesdeArchivo(file) {
  if (MIME_PERMITIDOS[file.mimetype]) {
    return MIME_PERMITIDOS[file.mimetype];
  }
  const ext = path.extname(file.originalname).toLowerCase();
  return EXT_PERMITIDAS[ext] || null;
}

function fileFilter(_req, file, cb) {
  if (tipoDesdeArchivo(file)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        `Tipo no permitido (${file.mimetype || 'desconocido'}). Use fotos (JPG, PNG, HEIC), video (MP4, MOV) o audio (MP3, WAV).`
      )
    );
  }
}

export const uploadArchivos = multer({
  storage,
  fileFilter,
  limits: { fileSize: 15 * 1024 * 1024, files: 5 },
});

const MENSAJES_MULTER = {
  LIMIT_FILE_SIZE: 'Archivo demasiado grande (máx. 15 MB por archivo)',
  LIMIT_FILE_COUNT: 'Máximo 5 archivos por reporte',
  LIMIT_UNEXPECTED_FILE:
    'Campo de archivo incorrecto. Selecciona archivos desde "Evidencias".',
};

/** Middleware que captura errores de Multer y responde en JSON */
export function procesarArchivos(req, res, next) {
  uploadArchivos.array('archivos', 5)(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      return res.status(400).json({
        mensaje: MENSAJES_MULTER[err.code] || err.message,
        codigo: err.code,
      });
    }

    return res.status(400).json({ mensaje: err.message });
  });
}

export function tipoAdjunto(file) {
  return tipoDesdeArchivo(file) || 'otro';
}

import Incidencia from '../models/Incidencia.js';
import { tipoAdjunto } from '../config/upload.js';

const TIPOS_VALIDOS = [
  'bache',
  'luminaria',
  'senalizacion',
  'emergencia_ciudadana',
  'emergencia',
  'otro',
];
const ESTADOS_VALIDOS = ['no_solucionado', 'solucionado'];

function parseUbicacion(body) {
  if (typeof body.ubicacion === 'string') {
    try {
      return JSON.parse(body.ubicacion);
    } catch {
      return { direccion: body.ubicacion };
    }
  }
  if (body.direccion) {
    return { direccion: body.direccion };
  }
  return body.ubicacion;
}

function validarIncidencia(body) {
  const errores = [];
  const ubicacion = parseUbicacion(body);

  if (!body.tipo || !TIPOS_VALIDOS.includes(body.tipo)) {
    errores.push(
      'tipo es obligatorio (bache, luminaria, senalizacion, emergencia_ciudadana, emergencia, otro)'
    );
  }

  if (!body.descripcion?.trim()) {
    errores.push('descripcion es obligatoria');
  }

  if (!ubicacion?.direccion?.trim()) {
    errores.push('ubicacion.direccion es obligatoria');
  }

  return { errores, ubicacion };
}

function mapearAdjuntos(files = []) {
  return files.map((file) => ({
    tipo: tipoAdjunto(file),
    nombre: file.originalname,
    url: `/uploads/${file.filename}`,
    mimeType: file.mimetype,
  }));
}

export async function crearIncidencia(req, res) {
  try {
    const { errores, ubicacion } = validarIncidencia(req.body);
    if (errores.length > 0) {
      return res.status(400).json({ mensaje: 'Datos inválidos', errores });
    }

    const incidencia = await Incidencia.create({
      tipo: req.body.tipo,
      descripcion: req.body.descripcion.trim(),
      ubicacion: {
        direccion: ubicacion.direccion.trim(),
        lat: ubicacion.lat,
        lng: ubicacion.lng,
      },
      estado: 'no_solucionado',
      adjuntos: mapearAdjuntos(req.files),
    });

    res.status(201).json(incidencia);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear incidencia', error: error.message });
  }
}

export async function listarIncidencias(req, res) {
  try {
    const filtro = {};
    if (req.query.estado && ESTADOS_VALIDOS.includes(req.query.estado)) {
      filtro.estado = req.query.estado;
    }

    const incidencias = await Incidencia.find(filtro).sort({ fechaReporte: -1 });
    res.json(incidencias);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al listar incidencias', error: error.message });
  }
}

export async function obtenerIncidencia(req, res) {
  try {
    const incidencia = await Incidencia.findById(req.params.id);
    if (!incidencia) {
      return res.status(404).json({ mensaje: 'Incidencia no encontrada' });
    }
    res.json(incidencia);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener incidencia', error: error.message });
  }
}

export async function actualizarEstado(req, res) {
  try {
    const { estado } = req.body;

    if (!estado || !ESTADOS_VALIDOS.includes(estado)) {
      return res.status(400).json({
        mensaje: 'Estado inválido',
        errores: ['estado debe ser no_solucionado o solucionado'],
      });
    }

    const incidencia = await Incidencia.findByIdAndUpdate(
      req.params.id,
      { estado },
      { new: true, runValidators: true }
    );

    if (!incidencia) {
      return res.status(404).json({ mensaje: 'Incidencia no encontrada' });
    }

    res.json(incidencia);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar estado', error: error.message });
  }
}

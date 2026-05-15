import {
  createIncidenciaConArchivos,
  fetchIncidencias,
  fetchHealth,
  updateEstadoIncidencia,
  ESTADOS,
} from '../models/incidenciaModel.js';

export async function cargarIncidencias(filtroEstado = null) {
  const incidencias = await fetchIncidencias(filtroEstado);
  return { incidencias, error: null };
}

export async function registrarIncidencia(formData, archivos = []) {
  const body = new FormData();
  body.append('tipo', formData.tipo);
  body.append('descripcion', formData.descripcion);
  body.append(
    'ubicacion',
    JSON.stringify({ direccion: formData.direccion })
  );

  archivos.forEach((file) => body.append('archivos', file));

  const incidencia = await createIncidenciaConArchivos(body);
  return { incidencia, error: null };
}

export async function cambiarEstadoIncidencia(id, estadoActual) {
  const nuevoEstado =
    estadoActual === ESTADOS.SOLUCIONADO
      ? ESTADOS.NO_SOLUCIONADO
      : ESTADOS.SOLUCIONADO;

  const incidencia = await updateEstadoIncidencia(id, nuevoEstado);
  return { incidencia, nuevoEstado };
}

export async function verificarSalud() {
  return fetchHealth();
}

export function formatearFecha(iso) {
  return new Date(iso).toLocaleString('es-MX', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function etiquetaTipo(tipo) {
  const mapa = {
    bache: 'Bache',
    luminaria: 'Luminaria',
    senalizacion: 'Señalización',
    emergencia_ciudadana: 'Emergencia ciudadana',
    emergencia: 'Emergencia',
    otro: 'Otro',
  };
  return mapa[tipo] || tipo;
}

export function etiquetaEstado(estado) {
  return estado === ESTADOS.SOLUCIONADO ? 'Solucionado' : 'No solucionado';
}

export { esTipoEmergencia } from '../models/incidenciaModel.js';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const SERVER_URL = import.meta.env.VITE_SERVER_URL || '';

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = isFormData
    ? { ...options.headers }
    : { 'Content-Type': 'application/json', ...options.headers };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(data.mensaje || 'Error en la solicitud');
      error.status = response.status;
      error.errores = data.errores;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(
        'Tiempo de espera agotado. Verifica que el backend esté corriendo (puerto 3000).'
      );
    }
    if (err instanceof TypeError) {
      throw new Error(
        'No se pudo conectar con el API. Ejecuta en otra terminal: cd backend && npm run dev'
      );
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchIncidencias(estado = null) {
  const query = estado ? `?estado=${estado}` : '';
  return request(`/incidencias${query}`);
}

export async function createIncidenciaConArchivos(formData) {
  return request('/incidencias', {
    method: 'POST',
    body: formData,
  });
}

export async function updateEstadoIncidencia(id, estado) {
  return request(`/incidencias/${id}/estado`, {
    method: 'PATCH',
    body: JSON.stringify({ estado }),
  });
}

export async function fetchHealth() {
  return request('/health');
}

export function urlAdjunto(ruta) {
  if (!ruta) return '';
  if (ruta.startsWith('http')) return ruta;
  return `${SERVER_URL}${ruta}`;
}

export const TIPOS_INCIDENCIA = [
  { value: 'bache', label: 'Bache' },
  { value: 'luminaria', label: 'Luminaria dañada' },
  { value: 'senalizacion', label: 'Señalización' },
  { value: 'emergencia_ciudadana', label: 'Emergencia ciudadana', emergencia: true },
  { value: 'emergencia', label: 'Emergencia', emergencia: true },
  { value: 'otro', label: 'Otro' },
];

export function esTipoEmergencia(tipo) {
  return tipo === 'emergencia' || tipo === 'emergencia_ciudadana';
}

export const ESTADOS = {
  NO_SOLUCIONADO: 'no_solucionado',
  SOLUCIONADO: 'solucionado',
};

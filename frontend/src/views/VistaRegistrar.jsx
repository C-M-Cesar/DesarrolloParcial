import { useState } from 'react';
import { TIPOS_INCIDENCIA, esTipoEmergencia } from '../models/incidenciaModel.js';

export default function VistaRegistrar({
  formData,
  onChange,
  onSubmit,
  enviando,
  mensaje,
  error,
}) {
  const [archivos, setArchivos] = useState([]);
  const [preview, setPreview] = useState([]);

  function handleArchivos(e) {
    const files = Array.from(e.target.files || []);
    setArchivos(files);
    setPreview(
      files.map((f) => ({
        nombre: f.name,
        tipo: f.type.startsWith('image/')
          ? 'imagen'
          : f.type.startsWith('video/')
            ? 'video'
            : 'audio',
      }))
    );
  }

  function handleSubmit(e) {
    onSubmit(e, archivos);
  }

  return (
    <section className="card vista-registrar">
      <h2>Registrar incidencia</h2>
      <p className="card-desc">
        Reporta un problema en la vía pública. Puedes adjuntar fotos, videos o audio (máx. 5 archivos, 15 MB c/u).
      </p>

      <form onSubmit={handleSubmit} className="form">
        <label>
          Tipo
          <select
            name="tipo"
            value={formData.tipo}
            onChange={onChange}
            required
            className={esTipoEmergencia(formData.tipo) ? 'select-emergencia' : ''}
          >
            {TIPOS_INCIDENCIA.map((t) => (
              <option key={t.value} value={t.value}>
                {t.emergencia ? '● ' : ''}
                {t.label}
              </option>
            ))}
          </select>
          {esTipoEmergencia(formData.tipo) && (
            <span className="tipo-emergencia-aviso">
              <span className="marcador-rojo" aria-hidden="true" />
              Reporte de emergencia — prioridad alta
            </span>
          )}
        </label>

        <label>
          Ubicación
          <input
            type="text"
            name="direccion"
            value={formData.direccion}
            onChange={onChange}
            placeholder="Ej. Av. Principal #123, Col. Centro"
            required
          />
        </label>

        <label>
          Descripción
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={onChange}
            placeholder="Describe el problema con detalle..."
            rows={4}
            required
          />
        </label>

        <label>
          Evidencias (fotos, video o audio)
          <input
            type="file"
            accept="image/*,video/*,audio/*"
            multiple
            onChange={handleArchivos}
          />
        </label>

        {preview.length > 0 && (
          <ul className="archivos-preview">
            {preview.map((p, i) => (
              <li key={i}>
                {p.tipo === 'imagen' && '📷'}
                {p.tipo === 'video' && '🎬'}
                {p.tipo === 'audio' && '🎵'} {p.nombre}
              </li>
            ))}
          </ul>
        )}

        {error && <p className="alert alert-error">{error}</p>}
        {mensaje && <p className="alert alert-success">{mensaje}</p>}

        <button type="submit" className="btn btn-primary" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Registrar incidencia'}
        </button>
      </form>
    </section>
  );
}

import { useState } from 'react';
import {
  etiquetaTipo,
  etiquetaEstado,
  formatearFecha,
  esTipoEmergencia,
} from '../controllers/incidenciaController.js';
import { ESTADOS } from '../models/incidenciaModel.js';
import AdjuntosIncidencia from './AdjuntosIncidencia.jsx';

const FILTROS = [
  { value: null, label: 'Todas' },
  { value: ESTADOS.NO_SOLUCIONADO, label: 'No solucionadas' },
  { value: ESTADOS.SOLUCIONADO, label: 'Solucionadas' },
];

export default function VistaListado({
  incidencias,
  cargando,
  error,
  onRecargar,
  onCambiarEstado,
  actualizandoId,
}) {
  const [filtro, setFiltro] = useState(null);

  const lista =
    filtro === null
      ? incidencias
      : incidencias.filter((i) => i.estado === filtro);

  return (
    <section className="card vista-listado">
      <div className="card-header">
        <div>
          <h2>Incidencias registradas</h2>
          <p className="card-desc">
            Consulta reportes y marca si fueron solucionados o no.
          </p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onRecargar}>
          Actualizar
        </button>
      </div>

      <div className="filtros-estado">
        {FILTROS.map((f) => (
          <button
            key={f.label}
            type="button"
            className={`filtro-btn ${filtro === f.value ? 'filtro-btn-active' : ''}`}
            onClick={() => setFiltro(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {cargando && <p className="loading">Cargando incidencias...</p>}
      {error && <p className="alert alert-error">{error}</p>}

      {!cargando && !error && lista.length === 0 && (
        <p className="empty">No hay incidencias en esta categoría.</p>
      )}

      {!cargando && lista.length > 0 && (
        <ul className="lista">
          {lista.map((inc) => (
            <li
              key={inc._id}
              className={`lista-item ${esTipoEmergencia(inc.tipo) ? 'lista-item-emergencia' : ''}`}
            >
              <div className="lista-item-top">
                <span
                  className={`badge badge-${inc.estado === ESTADOS.SOLUCIONADO ? 'solucionado' : 'no_solucionado'}`}
                >
                  {etiquetaEstado(inc.estado)}
                </span>
                <button
                  type="button"
                  className={`btn btn-estado ${inc.estado === ESTADOS.SOLUCIONADO ? 'btn-estado-revertir' : 'btn-estado-resolver'}`}
                  onClick={() => onCambiarEstado(inc._id, inc.estado)}
                  disabled={actualizandoId === inc._id}
                >
                  {actualizandoId === inc._id
                    ? 'Actualizando...'
                    : inc.estado === ESTADOS.SOLUCIONADO
                      ? 'Marcar no solucionado'
                      : 'Marcar solucionado'}
                </button>
              </div>
              <h3 className="lista-item-titulo">
                {esTipoEmergencia(inc.tipo) && (
                  <span className="marcador-rojo" title="Emergencia" aria-label="Emergencia" />
                )}
                {etiquetaTipo(inc.tipo)}
              </h3>
              <p className="ubicacion">{inc.ubicacion?.direccion}</p>
              <p className="descripcion">{inc.descripcion}</p>
              <AdjuntosIncidencia adjuntos={inc.adjuntos} />
              <time>{formatearFecha(inc.fechaReporte || inc.creadoEn)}</time>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

import { urlAdjunto } from '../models/incidenciaModel.js';

export default function AdjuntosIncidencia({ adjuntos = [] }) {
  if (!adjuntos.length) return null;

  return (
    <div className="adjuntos">
      {adjuntos.map((adj, i) => {
        const src = urlAdjunto(adj.url);
        if (adj.tipo === 'imagen') {
          return (
            <a key={i} href={src} target="_blank" rel="noreferrer" className="adjunto-item">
              <img src={src} alt={adj.nombre} />
            </a>
          );
        }
        if (adj.tipo === 'video') {
          return (
            <div key={i} className="adjunto-item adjunto-video">
              <video src={src} controls preload="metadata" />
            </div>
          );
        }
        if (adj.tipo === 'audio') {
          return (
            <div key={i} className="adjunto-item adjunto-audio">
              <span className="adjunto-label">{adj.nombre}</span>
              <audio src={src} controls preload="metadata" />
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

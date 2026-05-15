export default function LayoutNavegacion({ vistaActiva, onCambiarVista }) {
  return (
    <nav className="nav-vistas">
      <button
        type="button"
        className={`nav-btn ${vistaActiva === 'registrar' ? 'nav-btn-active' : ''}`}
        onClick={() => onCambiarVista('registrar')}
      >
        Registrar reporte
      </button>
      <button
        type="button"
        className={`nav-btn ${vistaActiva === 'listado' ? 'nav-btn-active' : ''}`}
        onClick={() => onCambiarVista('listado')}
      >
        Ver incidencias
      </button>
    </nav>
  );
}

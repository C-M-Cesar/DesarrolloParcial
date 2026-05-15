import { useCallback, useEffect, useState } from 'react';
import {
  cargarIncidencias,
  registrarIncidencia,
  cambiarEstadoIncidencia,
  verificarSalud,
} from './controllers/incidenciaController.js';
import LayoutNavegacion from './views/LayoutNavegacion.jsx';
import VistaRegistrar from './views/VistaRegistrar.jsx';
import VistaListado from './views/VistaListado.jsx';

const FORM_INICIAL = {
  tipo: 'bache',
  direccion: '',
  descripcion: '',
};

export default function App() {
  const [vista, setVista] = useState('registrar');
  const [formData, setFormData] = useState(FORM_INICIAL);
  const [incidencias, setIncidencias] = useState([]);
  const [cargandoLista, setCargandoLista] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [errorLista, setErrorLista] = useState(null);
  const [errorForm, setErrorForm] = useState(null);
  const [mensajeForm, setMensajeForm] = useState(null);
  const [apiOk, setApiOk] = useState(null);
  const [actualizandoId, setActualizandoId] = useState(null);

  const recargarLista = useCallback(async () => {
    setCargandoLista(true);
    setErrorLista(null);
    try {
      const { incidencias: lista } = await cargarIncidencias();
      setIncidencias(lista);
    } catch (err) {
      setErrorLista(err.message || 'No se pudo cargar el listado');
    } finally {
      setCargandoLista(false);
    }
  }, []);

  useEffect(() => {
    verificarSalud()
      .then(() => setApiOk(true))
      .catch(() => setApiOk(false));
  }, []);

  useEffect(() => {
    if (vista === 'listado') {
      recargarLista();
    }
  }, [vista, recargarLista]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e, archivos = []) {
    e.preventDefault();
    setEnviando(true);
    setErrorForm(null);
    setMensajeForm(null);

    try {
      await registrarIncidencia(formData, archivos);
      setMensajeForm('Incidencia registrada correctamente.');
      setFormData({ ...FORM_INICIAL });
      await recargarLista();
      setTimeout(() => setVista('listado'), 1200);
    } catch (err) {
      const detalle = err.errores?.join(', ');
      setErrorForm(detalle || err.message || 'Error al registrar');
    } finally {
      setEnviando(false);
    }
  }

  async function handleCambiarEstado(id, estadoActual) {
    setActualizandoId(id);
    try {
      const { incidencia } = await cambiarEstadoIncidencia(id, estadoActual);
      setIncidencias((prev) =>
        prev.map((inc) => (inc._id === id ? incidencia : inc))
      );
    } catch (err) {
      setErrorLista(err.message || 'No se pudo actualizar el estado');
    } finally {
      setActualizandoId(null);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <h1>Incidencias en vía pública</h1>
          <p>Sistema de registro y consulta — Examen parcial</p>
          {apiOk === false && (
            <p className="header-warn">
              No hay conexión con el API. Inicia el backend en el puerto 3000.
            </p>
          )}
          {apiOk === true && (
            <span className="status-dot" title="API conectada" />
          )}
        </div>
        <LayoutNavegacion vistaActiva={vista} onCambiarVista={setVista} />
      </header>

      <main className={`main main-${vista}`}>
        {vista === 'registrar' && (
          <VistaRegistrar
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            enviando={enviando}
            mensaje={mensajeForm}
            error={errorForm}
          />
        )}
        {vista === 'listado' && (
          <VistaListado
            incidencias={incidencias}
            cargando={cargandoLista}
            error={errorLista}
            onRecargar={recargarLista}
            onCambiarEstado={handleCambiarEstado}
            actualizandoId={actualizandoId}
          />
        )}
      </main>

      <footer className="footer">
        <p>Arquitectura MVC — Frontend + API REST + MongoDB</p>
      </footer>
    </div>
  );
}

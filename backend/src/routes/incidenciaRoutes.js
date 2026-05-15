import { Router } from 'express';
import {
  crearIncidencia,
  listarIncidencias,
  obtenerIncidencia,
  actualizarEstado,
} from '../controllers/incidenciaController.js';
import { procesarArchivos } from '../config/upload.js';

const router = Router();

router.post('/', procesarArchivos, crearIncidencia);
router.get('/', listarIncidencias);
router.get('/:id', obtenerIncidencia);
router.patch('/:id/estado', actualizarEstado);

export default router;

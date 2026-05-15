import { Router } from 'express';
import incidenciaRoutes from './incidenciaRoutes.js';
import { healthCheck } from '../controllers/healthController.js';

const router = Router();

router.get('/health', healthCheck);
router.use('/incidencias', incidenciaRoutes);

export default router;

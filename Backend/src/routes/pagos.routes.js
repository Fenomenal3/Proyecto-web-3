// src/routes/pagos.routes.js

import { Router } from 'express';

import {
    obtenerPagos,
    registrarPago
} from '../controllers/pagos.controller.js';

const router = Router();

router.get('/', obtenerPagos);

router.post('/', registrarPago);

export default router;
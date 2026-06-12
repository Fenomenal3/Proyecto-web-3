import { Router } from 'express';

import {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from '../controllers/productos.controller.js';

import { verificarToken } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/rol.middleware.js';

const router = Router();

// Públicas
router.get('/', obtenerProductos);
router.get('/:id', obtenerProducto);

// Solo Administrador
router.post('/', verificarToken, verificarRol('Administrador'), crearProducto);
router.patch('/:id', verificarToken, verificarRol('Administrador'), actualizarProducto);
router.delete('/:id', verificarToken, verificarRol('Administrador'), eliminarProducto);
export default router;
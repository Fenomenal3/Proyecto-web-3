// src/routes/clientes.routes.js

import { Router } from 'express';

import {
    obtenerClientes,
    obtenerCliente,
    obtenerClientePropio,
    actualizarCliente,
    actualizarMiPerfil,
    eliminarCliente
} from '../controllers/clientes.controller.js';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/rol.middleware.js';

const router = Router();
//Rutas para Cliente
router.get('/mi-perfil', verificarToken, obtenerClientePropio);
router.patch('/mi-perfil', verificarToken, actualizarMiPerfil);
// Rutas para Admin
router.get('/',  verificarToken, verificarRol(`Administrador`),obtenerClientes);
router.get('/:id',verificarToken, verificarRol(`Administrador`),obtenerCliente);
router.patch('/:id', verificarToken, verificarRol(`Administrador`),actualizarCliente);
router.delete('/:id', verificarToken, verificarRol(`Administrador`),eliminarCliente);
export default router;
// src/routes/usuarios.routes.js

import { Router } from 'express';

import {
    obtenerUsuarios,
    obtenerUsuario,
    crearUsuario,
    actualizarUsuario,
    actualizarUsuarioPassword,
    eliminarUsuario
} from '../controllers/usuarios.controller.js';

const router = Router();

router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUsuario);

router.post('/', crearUsuario);

router.patch('/:id', actualizarUsuario);
router.patch('/:id/password', actualizarUsuarioPassword);

router.delete('/:id', eliminarUsuario);

export default router;
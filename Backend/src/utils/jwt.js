// src/utils/jwt.js

import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const generarToken = (usuario) => {

    return jwt.sign(
        {
            id_usuario: usuario.id_usuario,
            correo: usuario.correo,
            rol: usuario.rol
        },
        env.JWT_SECRET,
        {
            expiresIn: env.JWT_EXPIRES_IN
        }
    );

};

export const verificarToken = (token) => {

    return jwt.verify(
        token,
        env.JWT_SECRET
    );

};
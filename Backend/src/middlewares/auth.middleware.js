// src/middlewares/auth.middleware.js

import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const verificarToken = (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                mensaje: 'Token no proporcionado'
            });
        }

        if (!authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                mensaje: 'Formato de token inválido'
            });
        }

        const token = authHeader.split(' ')[1];

        const payload = jwt.verify(
            token,
            env.JWT_SECRET
        );

        req.usuario = payload;

        next();

    } catch (error) {

        return res.status(401).json({
            mensaje: 'Token inválido o expirado'
        });

    }

};
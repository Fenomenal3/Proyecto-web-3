// src/validators/cliente.validator.js

import { body } from 'express-validator';

export const clienteValidator = [

    body('id_usuario')
        .notEmpty()
        .withMessage(
            'El usuario es obligatorio'
        )
        .isInt()
        .withMessage(
            'El id_usuario debe ser numérico'
        ),

    body('nombres')
        .notEmpty()
        .withMessage(
            'Los nombres son obligatorios'
        )
        .isLength({ min: 2, max: 100 })
        .withMessage(
            'Los nombres deben tener entre 2 y 100 caracteres'
        ),

    body('apellidos')
        .notEmpty()
        .withMessage(
            'Los apellidos son obligatorios'
        )
        .isLength({ min: 2, max: 100 })
        .withMessage(
            'Los apellidos deben tener entre 2 y 100 caracteres'
        ),

    body('telefono')
        .optional()
        .isLength({ min: 7, max: 20 })
        .withMessage(
            'Teléfono inválido'
        )
];
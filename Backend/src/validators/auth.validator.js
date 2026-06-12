// src/validators/auth.validator.js

import { body } from 'express-validator';

export const registerValidator = [
    body('correo')
        .notEmpty()
        .withMessage('El correo es obligatorio')
        .isEmail()
        .withMessage('Correo inválido'),

    body('password')
        .notEmpty()
        .withMessage('La contraseña es obligatoria')
        .isLength({ min: 8 })
        .withMessage(
            'La contraseña debe tener al menos 8 caracteres'
        ),

    body('id_rol')
        .notEmpty()
        .withMessage('El rol es obligatorio')
        .isInt()
        .withMessage('El rol debe ser numérico')
];

export const loginValidator = [
    body('correo')
        .notEmpty()
        .withMessage('El correo es obligatorio')
        .isEmail()
        .withMessage('Correo inválido'),

    body('password')
        .notEmpty()
        .withMessage('La contraseña es obligatoria')
];
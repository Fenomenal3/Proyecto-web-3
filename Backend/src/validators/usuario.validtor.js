// src/validators/usuario.validator.js

import { body } from 'express-validator';

export const usuarioValidator = [

    body('id_rol')
        .notEmpty()
        .withMessage('El rol es obligatorio')
        .isInt({ min: 1 })
        .withMessage('El id_rol debe ser numérico'),

    body('correo')
        .notEmpty()
        .withMessage('El correo es obligatorio')
        .isEmail()
        .withMessage('Correo electrónico inválido')
        .normalizeEmail(),

    body('password')
        .notEmpty()
        .withMessage('La contraseña es obligatoria')
        .isLength({ min: 6 })
        .withMessage(
            'La contraseña debe tener al menos 6 caracteres'
        )

];

export const actualizarUsuarioValidator = [

    body('id_rol')
        .optional()
        .isInt({ min: 1 })
        .withMessage('El id_rol debe ser numérico'),

    body('correo')
        .optional()
        .isEmail()
        .withMessage('Correo inválido'),

    body('password')
        .optional()
        .isLength({ min: 6 })
        .withMessage(
            'La contraseña debe tener al menos 6 caracteres'
        ),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage(
            'El campo activo debe ser true o false'
        )

];
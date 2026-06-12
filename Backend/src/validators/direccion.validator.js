// src/validators/direccion.validator.js

import { body } from 'express-validator';

export const direccionValidator = [

    body('id_cliente')
        .notEmpty()
        .withMessage('El cliente es obligatorio')
        .isInt({ min: 1 })
        .withMessage('El id_cliente debe ser válido'),

    body('departamento')
        .notEmpty()
        .withMessage('El departamento es obligatorio')
        .isLength({ min: 2, max: 100 })
        .withMessage(
            'El departamento debe tener entre 2 y 100 caracteres'
        ),

    body('ciudad')
        .notEmpty()
        .withMessage('La ciudad es obligatoria')
        .isLength({ min: 2, max: 100 })
        .withMessage(
            'La ciudad debe tener entre 2 y 100 caracteres'
        ),

    body('direccion')
        .notEmpty()
        .withMessage('La dirección es obligatoria')
        .isLength({ min: 5 })
        .withMessage(
            'La dirección debe tener al menos 5 caracteres'
        ),

    body('zona')
        .optional()
        .isLength({ max: 150 })
        .withMessage(
            'La zona no puede exceder 150 caracteres'
        ),

    body('referencia')
        .optional()
        .isLength({ max: 255 })
        .withMessage(
            'La referencia es demasiado larga'
        )

];
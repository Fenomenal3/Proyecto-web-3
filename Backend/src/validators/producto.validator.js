// src/validators/producto.validator.js

import { body } from 'express-validator';

export const productoValidator = [

    body('nombre')
        .notEmpty()
        .withMessage('El nombre es obligatorio')
        .isLength({ min: 3, max: 150 })
        .withMessage(
            'El nombre debe tener entre 3 y 150 caracteres'
        ),

    body('precio')
        .notEmpty()
        .withMessage('El precio es obligatorio')
        .isFloat({ min: 0.01 })
        .withMessage(
            'El precio debe ser mayor a cero'
        ),

    body('stock')
        .notEmpty()
        .withMessage('El stock es obligatorio')
        .isInt({ min: 0 })
        .withMessage(
            'El stock no puede ser negativo'
        ),

    body('marca_vehiculo')
        .notEmpty()
        .withMessage(
            'La marca del vehículo es obligatoria'
        ),

    body('modelo_vehiculo')
        .notEmpty()
        .withMessage(
            'El modelo del vehículo es obligatorio'
        ),

    body('estado')
        .optional()
        .isIn([
            'ACTIVO',
            'INACTIVO'
        ])
        .withMessage(
            'Estado inválido'
        )
];
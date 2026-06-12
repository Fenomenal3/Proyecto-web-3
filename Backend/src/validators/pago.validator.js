// src/validators/pago.validator.js

import { body } from 'express-validator';

export const pagoValidator = [

    body('id_pedido')
        .notEmpty()
        .withMessage('El pedido es obligatorio')
        .isInt({ min: 1 })
        .withMessage('El id_pedido debe ser un número válido'),

    body('metodo_pago')
        .notEmpty()
        .withMessage('El método de pago es obligatorio')
        .isIn([
            'EFECTIVO',
            'TRANSFERENCIA',
            'QR',
            'TARJETA'
        ])
        .withMessage('Método de pago no válido'),

    body('monto')
        .notEmpty()
        .withMessage('El monto es obligatorio')
        .isFloat({ min: 0.01 })
        .withMessage('El monto debe ser mayor a cero')

];
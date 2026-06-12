// src/validators/pedido.validator.js

import { body } from 'express-validator';

export const pedidoValidator = [

    body('id_cliente')
        .notEmpty()
        .withMessage(
            'El cliente es obligatorio'
        )
        .isInt()
        .withMessage(
            'El id_cliente debe ser numérico'
        ),

    body('id_direccion')
        .notEmpty()
        .withMessage(
            'La dirección es obligatoria'
        )
        .isInt()
        .withMessage(
            'El id_direccion debe ser numérico'
        ),

    body('total')
        .notEmpty()
        .withMessage(
            'El total es obligatorio'
        )
        .isFloat({ min: 0 })
        .withMessage(
            'El total debe ser válido'
        )
];

export const estadoPedidoValidator = [

    body('estado')
        .notEmpty()
        .withMessage(
            'El estado es obligatorio'
        )
        .isIn([
            'PENDIENTE',
            'PAGADO',
            'ENVIADO',
            'ENTREGADO',
            'CANCELADO'
        ])
        .withMessage(
            'Estado de pedido inválido'
        )
];
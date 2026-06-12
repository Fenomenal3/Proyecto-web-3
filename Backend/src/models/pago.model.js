// src/models/pago.model.js

import { pool } from '../config/database.js';

export const obtenerPagos = async () => {
    const { rows } = await pool.query(
        'SELECT * FROM pagos'
    );

    return rows;
};

export const registrarPago = async ({
    id_pedido,
    metodo_pago,
    monto
}) => {

    const { rows } = await pool.query(
        `
        INSERT INTO pagos
        (
            id_pedido,
            metodo_pago,
            monto
        )
        VALUES ($1,$2,$3)
        RETURNING *
        `,
        [
            id_pedido,
            metodo_pago,
            monto
        ]
    );

    return rows[0];
};
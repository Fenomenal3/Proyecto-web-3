import { pool } from '../config/database.js';

export const crearDetallePedido = async ({
    id_pedido,
    id_producto,
    cantidad,
    precio_unitario,
    subtotal
}) => {

    const { rows } = await pool.query(
        `
        INSERT INTO detalle_pedidos
        (
            id_pedido,
            id_producto,
            cantidad,
            precio_unitario,
            subtotal
        )
        VALUES ($1,$2,$3,$4,$5)
        RETURNING *
        `,
        [
            id_pedido,
            id_producto,
            cantidad,
            precio_unitario,
            subtotal
        ]
    );

    return rows[0];
};

export const obtenerDetallesPedido = async (
    id_pedido
) => {

    const { rows } = await pool.query(
        `
        SELECT
            dp.id_detalle,
            dp.cantidad,
            dp.precio_unitario,
            dp.subtotal,
            p.id_producto,
            p.nombre
        FROM detalle_pedidos dp
        INNER JOIN productos p
            ON dp.id_producto = p.id_producto
        WHERE dp.id_pedido = $1
        `,
        [id_pedido]
    );

    return rows;
};
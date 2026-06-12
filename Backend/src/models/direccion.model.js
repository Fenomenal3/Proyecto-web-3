// src/models/direccion.model.js

import { pool } from '../config/database.js';

export const obtenerDirecciones = async () => {
    const { rows } = await pool.query(
        'SELECT * FROM direcciones_envio'
    );

    return rows;
};

export const crearDireccion = async (
    direccion
) => {

    const {
        id_cliente,
        departamento,
        ciudad,
        zona,
        direccion: dir,
        referencia
    } = direccion;

    const { rows } = await pool.query(
        `
        INSERT INTO direcciones_envio
        (
            id_cliente,
            departamento,
            ciudad,
            zona,
            direccion,
            referencia
        )
        VALUES
        ($1,$2,$3,$4,$5,$6)
        RETURNING *
        `,
        [
            id_cliente,
            departamento,
            ciudad,
            zona,
            dir,
            referencia
        ]
    );

    return rows[0];
};

export const actualizarDireccion = async (
    id,
    direccion
) => {

    const {
        departamento,
        ciudad,
        zona,
        direccion: dir,
        referencia
    } = direccion;

    const { rows } = await pool.query(
        `
        UPDATE direcciones_envio
        SET departamento=$1,
            ciudad=$2,
            zona=$3,
            direccion=$4,
            referencia=$5
        WHERE id_direccion=$6
        RETURNING *
        `,
        [
            departamento,
            ciudad,
            zona,
            dir,
            referencia,
            id
        ]
    );

    return rows[0];
};

export const eliminarDireccion = async (id) => {
    await pool.query(
        `
        DELETE FROM direcciones_envio
        WHERE id_direccion=$1
        `,
        [id]
    );
};
export const obtenerDireccion = async (id) => {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM direcciones_envio
        WHERE id_direccion = $1
        `,
        [id]
    );

    return rows[0];
};

export const obtenerPorUsuario = async (id_usuario) => {
    const { rows } = await pool.query(
        `
        SELECT
            d.*
        FROM direcciones_envio d
        INNER JOIN clientes c
            ON d.id_cliente = c.id_cliente
        WHERE c.id_usuario = $1
        ORDER BY d.id_direccion
        `,
        [id_usuario]
    );

    return rows;
};
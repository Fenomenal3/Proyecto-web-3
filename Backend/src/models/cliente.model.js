// src/models/cliente.model.js

import { pool } from '../config/database.js';

export const obtenerClientes = async () => {
    const { rows } = await pool.query(
        'SELECT * FROM clientes'
    );

    return rows;
};

export const obtenerCliente = async (id) => {
    const { rows } = await pool.query(
        'SELECT * FROM clientes WHERE id_cliente = $1',
        [id]
    );

    return rows[0];
};

export const obtenerPorUsuario = async (id_usuario) => {
    const { rows } = await pool.query(
        `
        SELECT
            c.id_cliente,
            c.nombres,
            c.apellidos,
            c.telefono,
            u.correo
        FROM clientes c
        INNER JOIN usuarios u
            ON c.id_usuario = u.id_usuario
        WHERE c.id_usuario = $1
        `,
        [id_usuario]
    );

    return rows[0];
};

export const crearCliente = async ({
    id_usuario,
    nombres,
    apellidos,
    telefono
}) => {
    const { rows } = await pool.query(
        `
        INSERT INTO clientes
        (id_usuario,nombres,apellidos,telefono)
        VALUES ($1,$2,$3,$4)
        RETURNING *
        `,
        [
            id_usuario,
            nombres,
            apellidos,
            telefono
        ]
    );

    return rows[0];
};

export const actualizarPorUsuario = async (
    id_usuario,
    {
        nombres,
        apellidos,
        telefono
    }
) => {

    const { rows } = await pool.query(
        `
        UPDATE clientes
        SET nombres = $1,
            apellidos = $2,
            telefono = $3
        WHERE id_usuario = $4
        RETURNING *
        `,
        [
            nombres,
            apellidos,
            telefono,
            id_usuario
        ]
    );

    return rows[0];
};

export const actualizarCliente = async (
    id,
    {
        nombres,
        apellidos,
        telefono
    }
) => {
    const { rows } = await pool.query(
        `
        UPDATE clientes
        SET nombres=$1,
            apellidos=$2,
            telefono=$3
        WHERE id_cliente=$4
        RETURNING *
        `,
        [
            nombres,
            apellidos,
            telefono,
            id
        ]
    );

    return rows[0];
};

export const eliminarCliente = async (id) => {
    await pool.query(
        'DELETE FROM clientes WHERE id_cliente = $1',
        [id]
    );
};
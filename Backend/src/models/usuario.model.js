

import { pool } from '../config/database.js';

export const obtenerUsuarios = async () => {
    const { rows } = await pool.query(`
        SELECT
            u.id_usuario,
            u.id_rol,
            u.correo,
            r.nombre AS rol,
            u.activo
        FROM usuarios u
        INNER JOIN roles r
            ON u.id_rol = r.id_rol
        ORDER BY u.id_usuario
    `);


    return rows;
};

export const obtenerUsuario = async (id) => {
    const { rows } = await pool.query(`
        SELECT
            u.id_usuario,
            u.id_rol,
            u.correo,
            r.nombre AS rol,
            u.activo
        FROM usuarios u
        INNER JOIN roles r
            ON u.id_rol = r.id_rol
        WHERE u.id_usuario = $1
    `, [id]);

    return rows[0];
};

export const crearUsuario = async ({
    id_rol,
    correo,
    password
}) => {
    const { rows } = await pool.query(
        `
        INSERT INTO usuarios
        (id_rol, correo, password)
        VALUES ($1,$2,$3)
        RETURNING *
        `,
        [id_rol, correo, password]
    );

    return rows[0];
};

export const actualizarUsuario = async (id,
    {
        id_rol,
        correo,
        activo
    }) => {
    const { rows } = await pool.query(
        `
        UPDATE usuarios
        SET id_rol=$1,
            correo=$2,
            activo=$3
        WHERE id_usuario=$4
        RETURNING *
        `,
        [id_rol, correo, activo, id]
    );

    return rows[0];
};
export const actualizarUsuarioPassword = async (id,password) => {
    const { rows } = await pool.query(
        `
        UPDATE usuarios
        SET password=$1
        WHERE id_usuario=$2
        RETURNING *
        `,
        [password, id]
    );

    return rows[0];
};

export const eliminarUsuario = async (id) => {
    await pool.query(
        'DELETE FROM usuarios WHERE id_usuario=$1',
        [id]
    );
};

export const buscarPorCorreo = async (correo) => {
    const { rows } = await pool.query(
        `SELECT u.*,
            r.nombre AS rol
        FROM usuarios u
        INNER JOIN roles r
            ON u.id_rol = r.id_rol
        WHERE correo = $1
        `,
        [correo]
    );

    return rows[0];
};
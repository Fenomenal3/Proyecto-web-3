import bcrypt from 'bcrypt';
import * as UsuarioModel from '../models/usuario.model.js';

export const obtenerUsuarios = async () => {
    return await UsuarioModel.obtenerUsuarios();
};

export const obtenerUsuario = async (id) => {
    return await UsuarioModel.obtenerUsuario(id);
};

export const crearUsuario = async (datos) => {
    return await UsuarioModel.crearUsuario(datos);
};

export const actualizarUsuario = async (id,datos) => {
    const usuarioActual =
        await UsuarioModel.obtenerUsuario(id);
    return await UsuarioModel.actualizarUsuario(
        id,{
            id_rol:
                datos.id_rol ??
                usuarioActual.id_rol,

            correo:
                datos.correo ??
                usuarioActual.correo,

            activo:
                datos.activo ??
                usuarioActual.activo
        }
    );
};
export const actualizarUsuarioPassword = async (id, password) => {
    if (password.length < 8) {
    throw new Error(
        'La contraseña debe tener al menos 8 caracteres'
    );
}

if (!/[A-Z]/.test(password)) {
    throw new Error(
        'La contraseña debe contener una mayúscula'
    );
}

if (!/[a-z]/.test(password)) {
    throw new Error(
        'La contraseña debe contener una minúscula'
    );
}

if (!/\d/.test(password)) {
    throw new Error(
        'La contraseña debe contener un número'
    );
}
    const passwordHashed = await bcrypt.hash(password, 10);
    return await UsuarioModel.actualizarUsuarioPassword(id, passwordHashed);
};

export const eliminarUsuario = async (id) => {
    return await UsuarioModel.eliminarUsuario(id);
};
import * as ClienteModel from '../models/cliente.model.js';

export const obtenerClientes = async () => {
    return await ClienteModel.obtenerClientes();
};

export const obtenerCliente = async (id) => {
    return await ClienteModel.obtenerCliente(id);
};
export const obtenerPorUsuarioPropio = async (id_usuario) => {
    return await ClienteModel.obtenerPorUsuario(id_usuario);
};

export const crearCliente = async (datos) => {
    return await ClienteModel.crearCliente(datos);
};
export const actualizarPorUsuario = async (id_usuario, datos) => {
    const clienteActual = await ClienteModel.obtenerPorUsuario(id_usuario);
    return await ClienteModel.actualizarPorUsuario(id_usuario,{
            nombres:
                datos.nombres ??
                clienteActual.nombres,

            apellidos:
                datos.apellidos ??
                clienteActual.apellidos,

            telefono:
                datos.telefono ??
                clienteActual.telefono
        });
};

export const actualizarCliente = async (id, datos) => {
    return await ClienteModel.actualizarCliente(id, datos);
};

export const eliminarCliente = async (id) => {
    return await ClienteModel.eliminarCliente(id);
};
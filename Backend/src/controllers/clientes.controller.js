import * as ClienteService from '../services/cliente.service.js';

export const obtenerClientes = async (req, res, next) => {
    try {
        const clientes = await ClienteService.obtenerClientes();

        res.status(200).json(clientes);
    } catch (error) {
        next(error);
    }
};

export const obtenerCliente = async (req, res, next) => {
    try {
        const cliente = await ClienteService.obtenerCliente(req.params.id);

        res.status(200).json(cliente);
    } catch (error) {
        next(error);
    }
};
export const obtenerClientePropio = async (req, res, next) => {
    try {
        const id_usuario = req.usuario.id_usuario;

        const cliente = await ClienteService.obtenerPorUsuarioPropio(id_usuario);
        console.log(cliente);
        res.json(cliente);
    } catch (error) {
        next(error);
    }
};
export const crearCliente = async (req, res, next) => {
    try {
        const cliente = await ClienteService.crearCliente(req.body);

        res.status(201).json(cliente);
    } catch (error) {
        next(error);
    }
};

export const actualizarCliente = async (req, res, next) => {
    try {
        const cliente = await ClienteService.actualizarCliente(
            req.params.id,
            req.body
        );

        res.status(200).json(cliente);
    } catch (error) {
        next(error);
    }
};
export const actualizarMiPerfil = async (req, res, next) => {
    try {
        const id_usuario = req.usuario.id_usuario;

        const resultado = await ClienteService.actualizarPorUsuario(id_usuario,req.body);
        res.json(resultado);
    } catch (error) {
        next(error);
    }
};
export const eliminarCliente = async (req, res, next) => {
    try {
        await ClienteService.eliminarCliente(req.params.id);

        res.status(200).json({
            mensaje: 'Cliente eliminado correctamente'
        });
    } catch (error) {
        next(error);
    }
};
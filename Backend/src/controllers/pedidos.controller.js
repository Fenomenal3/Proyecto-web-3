import * as PedidoService from '../services/pedido.service.js';

export const obtenerPedidos = async (req, res, next) => {
    try {
        const pedidos =
            await PedidoService.obtenerPedidos();

        res.status(200).json(pedidos);
    } catch (error) {
        next(error);
    }
};

export const obtenerPedido = async (req, res, next) => {
    try {
        const pedido =
            await PedidoService.obtenerPedido(
                req.params.id
            );

        res.status(200).json(pedido);
    } catch (error) {
        next(error);
    }
};

export const crearPedido = async (req, res, next) => {
    try {

        const id_usuario =
            req.usuario.id_usuario;

        const pedido =
            await PedidoService.crearPedido(
                id_usuario,
                req.body
            );

        res.status(201).json(pedido);

    } catch (error) {
        next(error);
    }
};

export const actualizarEstadoPedido = async (req, res, next) => {
    try {
        const pedido =
            await PedidoService.actualizarEstadoPedido(
                req.params.id,
                req.body
            );

        res.status(200).json(pedido);
    } catch (error) {
        next(error);
    }
};

export const obtenerMisPedidos = async (req, res, next) => {
    try {

        const id_usuario = req.usuario.id_usuario;

        const pedidos = await PedidoService.obtenerMisPedidos(id_usuario);

        res.status(200).json(pedidos);

    } catch (error) {
        next(error);
    }
};
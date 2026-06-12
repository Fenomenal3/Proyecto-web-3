
import * as PagoService from '../services/pago.service.js';

export const obtenerPagos = async (req, res, next) => {
    try {
        const pagos = await PagoService.obtenerPagos();

        res.status(200).json(pagos);
    } catch (error) {
        next(error);
    }
};

export const registrarPago = async (req, res, next) => {
    try {
        const pago = await PagoService.registrarPago(req.body);

        res.status(201).json(pago);
    } catch (error) {
        next(error);
    }
};
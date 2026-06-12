// src/services/pago.service.js

import * as PagoModel from '../models/pago.model.js';

export const obtenerPagos = async () => {
    return await PagoModel.obtenerPagos();
};

export const registrarPago = async (datos) => {
    return await PagoModel.registrarPago(datos);
};
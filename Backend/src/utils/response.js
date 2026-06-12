// src/utils/response.js

export const respuestaExitosa = (
    res,
    data,
    mensaje = 'Operación exitosa',
    status = 200
) => {

    return res.status(status).json({
        ok: true,
        mensaje,
        data
    });

};

export const respuestaError = (
    res,
    mensaje = 'Error interno',
    status = 500
) => {

    return res.status(status).json({
        ok: false,
        mensaje
    });

};
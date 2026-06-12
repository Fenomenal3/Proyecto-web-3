// src/middlewares/error.middleware.js

export const manejarErrores = (
    err,
    req,
    res,
    next
) => {

    console.error(err);

    return res.status(
        err.status || 500
    ).json({

        mensaje:
            err.message ||
            'Error interno del servidor'

    });

};
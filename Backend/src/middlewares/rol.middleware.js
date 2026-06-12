// src/middlewares/rol.middleware.js

export const verificarRol = (...rolesPermitidos) => {

    return (req, res, next) => {

        const { rol } = req.usuario;

        if (!rolesPermitidos.includes(rol)) {

            return res.status(403).json({
                mensaje: 'No tiene permisos para acceder'
            });

        }

        next();

    };

};
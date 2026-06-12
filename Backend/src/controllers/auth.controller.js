import * as AuthService from '../services/auth.service.js';

export const registrar = async (req, res, next) => {
    try {
        const resultado = await AuthService.registrar(req.body);

        res.status(201).json(resultado);
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const resultado = await AuthService.login(req.body);

        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
};
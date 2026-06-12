
import * as UsuarioService from '../services/usuario.service.js';

export const obtenerUsuarios = async (req, res, next) => {
    try {
        const usuarios = await UsuarioService.obtenerUsuarios();

        res.status(200).json(usuarios);
    } catch (error) {
        next(error);
    }
};

export const obtenerUsuario = async (req, res, next) => {
    try {
        const usuario = await UsuarioService.obtenerUsuario(req.params.id);

        res.status(200).json(usuario);
    } catch (error) {
        next(error);
    }
};

export const crearUsuario = async (req, res, next) => {
    try {
        const usuario = await UsuarioService.crearUsuario(req.body);

        res.status(201).json({ mensaje: 'Usuario creado correctamente' });
    } catch (error) {
        next(error);
    }
};

export const actualizarUsuario = async (req, res, next) => {
    try {
        const usuario = await UsuarioService.actualizarUsuario(
            req.params.id,
            req.body
        );

        res.status(200).json({ mensaje: 'Usuario actualizado correctamente' });
    } catch (error) {
        next(error);
    }
};

export const actualizarUsuarioPassword = async (req, res, next) => {
    try {
        const usuario = await UsuarioService.actualizarUsuarioPassword(req.params.id, req.body.password);
        res.status(200).json({ mensaje: 'Contraseña actualizada correctamente' });
    } catch (error) {
        next(error);
    }
};
export const eliminarUsuario = async (req, res, next) => {
    try {
        await UsuarioService.eliminarUsuario(req.params.id);

        res.status(200).json({
            mensaje: 'Usuario eliminado correctamente'
        });
    } catch (error) {
        next(error);
    }
};
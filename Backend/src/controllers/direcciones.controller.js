import * as DireccionService from "../services/direccion.service.js";

export const obtenerDirecciones = async (req, res, next) => {
  try {
    const direcciones = await DireccionService.obtenerDirecciones();

    res.status(200).json(direcciones);
  } catch (error) {
    next(error);
  }
};

export const crearDireccion = async (req, res, next) => {
  try {
    const id_usuario = req.usuario.id_usuario;

    const direccion = await DireccionService.crearDireccion(
      id_usuario,
      req.body,
    );

    res.status(201).json(direccion);
  } catch (error) {
    next(error);
  }
};

export const actualizarDireccion = async (req, res, next) => {
  try {
    const direccion = await DireccionService.actualizarDireccion(
      req.params.id,
      req.body,
    );

    res.status(200).json(direccion);
  } catch (error) {
    next(error);
  }
};

export const eliminarDireccion = async (req, res, next) => {
  try {
    await DireccionService.eliminarDireccion(req.params.id);

    res.status(200).json({ mensaje: "Dirección eliminada correctamente" });
  } catch (error) {
    next(error);
  }
};
export const obtenerMisDirecciones = async (req, res, next) => {
  try {
    const id_usuario = req.usuario.id_usuario;

    const direcciones = await DireccionService.obtenerPorUsuario(id_usuario);
    res.json(direcciones);
  } catch (error) {
    next(error);
  }
};
export const obtenerDireccion = async (req, res, next) => {
  try {
    const direccion = await DireccionService.obtenerDireccion(req.params.id);

    res.json(direccion);
  } catch (error) {
    next(error);
  }
};

export const actualizarMiDireccion = async (req, res, next) => {
  try {
    const id_usuario = req.usuario.id_usuario;

    const direccion = await DireccionService.actualizarPorUsuario(
      id_usuario,
      req.params.id,
      req.body,
    );

    res.status(200).json(direccion);
  } catch (error) {
    next(error);
  }
};
export const eliminarMiDireccion = async (req, res, next) => {
  try {
    const id_usuario = req.usuario.id_usuario;

    await DireccionService.eliminarPorUsuario(id_usuario, req.params.id);

    res.status(200).json({
      mensaje: "Dirección eliminada correctamente",
    });
  } catch (error) {
    next(error);
  }
};

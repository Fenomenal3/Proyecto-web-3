import * as DireccionModel from "../models/direccion.model.js";
import * as ClienteModel from "../models/cliente.model.js";

// ADMIN

export const obtenerDirecciones = async () => {
  return await DireccionModel.obtenerDirecciones();
};

export const obtenerDireccion = async (id) => {
  return await DireccionModel.obtenerDireccion(id);
};

export const actualizarDireccion = async (id, datos) => {
  const direccionActual = await DireccionModel.obtenerDireccion(id);
  return await DireccionModel.actualizarDireccion(id, {
    departamento: datos.departamento ?? direccionActual.departamento,

    ciudad: datos.ciudad ?? direccionActual.ciudad,

    zona: datos.zona ?? direccionActual.zona,

    direccion: datos.direccion ?? direccionActual.direccion,

    referencia: datos.referencia ?? direccionActual.referencia,
  });
};

export const eliminarDireccion = async (id) => {
  return await DireccionModel.eliminarDireccion(id);
};

// CLIENTE

export const obtenerPorUsuario = async (id_usuario) => {
  return await DireccionModel.obtenerPorUsuario(id_usuario);
};

export const crearDireccion = async (id_usuario, datos) => {
  const cliente = await ClienteModel.obtenerPorUsuario(id_usuario);

  if (!cliente) {
    throw new Error("Cliente no encontrado");
  }

  return await DireccionModel.crearDireccion({
    id_cliente: cliente.id_cliente,
    ...datos,
  });
};

export const actualizarPorUsuario = async (id_usuario, id_direccion, datos) => {
  const cliente = await ClienteModel.obtenerPorUsuario(id_usuario);

  if (!cliente) {
    throw new Error("Cliente no encontrado");
  }

  const direccion = await DireccionModel.obtenerDireccion(id_direccion);

  if (!direccion) {
    throw new Error("Dirección no encontrada");
  }

  if (direccion.id_cliente !== cliente.id_cliente) {
    throw new Error("No tiene permisos para modificar esta dirección");
  }

  return await DireccionModel.actualizarDireccion(id_direccion, {
    departamento: datos.departamento ?? direccion.departamento,

    ciudad: datos.ciudad ?? direccion.ciudad,

    zona: datos.zona ?? direccion.zona,

    direccion: datos.direccion ?? direccion.direccion,

    referencia: datos.referencia ?? direccion.referencia,
  });
};

export const eliminarPorUsuario = async (id_usuario, id_direccion) => {
  const cliente = await ClienteModel.obtenerPorUsuario(id_usuario);

  if (!cliente) {
    throw new Error("Cliente no encontrado");
  }

  const direccion = await DireccionModel.obtenerDireccion(id_direccion);

  if (!direccion) {
    throw new Error("Dirección no encontrada");
  }

  if (direccion.id_cliente !== cliente.id_cliente) {
    throw new Error("No tiene permisos para eliminar esta dirección");
  }

  await DireccionModel.eliminarDireccion(id_direccion);

  return {
    mensaje: "Dirección eliminada correctamente",
  };
};

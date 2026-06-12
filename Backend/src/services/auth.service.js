import * as UsuarioModel from "../models/usuario.model.js";
import * as ClienteModel from "../models/cliente.model.js";
import { hashPassword } from "../utils/hash.js";
import { compararPassword } from "../utils/hash.js";
import { generarToken } from "../utils/jwt.js";

export const registrar = async ({
  correo,
  password,
  nombres,
  apellidos,
  telefono,
}) => {
  if (password.length < 8) {
    throw new Error("La contraseña debe tener al menos 8 caracteres");
  }

  if (!/[A-Z]/.test(password)) {
    throw new Error("La contraseña debe contener una mayúscula");
  }

  if (!/[a-z]/.test(password)) {
    throw new Error("La contraseña debe contener una minúscula");
  }

  if (!/\d/.test(password)) {
    throw new Error("La contraseña debe contener un número");
  }
  const usuarioExistente = await UsuarioModel.buscarPorCorreo(correo);

  if (usuarioExistente) {
    throw new Error("El correo ya se encuentra registrado");
  }

  const passwordHash = await hashPassword(password);

  const usuario = await UsuarioModel.crearUsuario({
    id_rol: 2,
    correo,
    password: passwordHash,
  });
  await ClienteModel.crearCliente({
    id_usuario: usuario.id_usuario,
    nombres,
    apellidos,
    telefono,
  });
  return {
    mensaje: "Usuario registrado correctamente",
  };
};

export const login = async ({ correo, password }) => {
  const usuario = await UsuarioModel.buscarPorCorreo(correo);

  if (!usuario) {
    throw new Error("Correo o contraseña incorrectos");
  }

  const coincide = await compararPassword(password, usuario.password);

  if (!coincide) {
    throw new Error("Correo o contraseña incorrectos");
  }

  const token = generarToken(usuario);

  // obtener info extra del cliente si es necesario
  const cliente = await ClienteModel.obtenerPorUsuario(usuario.id_usuario);

  return {
    mensaje: "Login exitoso",
    token,
    usuario: {
      id_usuario: usuario.id_usuario,
      correo: usuario.correo,
      rol: usuario.id_rol === 1 ? "Administrador" : "Cliente",
      cliente: cliente || null,
    },
  };
};

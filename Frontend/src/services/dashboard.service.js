import api from "../api/axios";

export const obtenerProductos = async () => {
  const { data } = await api.get("/productos");
  return data;
};

export const obtenerPedidos = async () => {
  const { data } = await api.get("/pedidos");
  return data;
};

export const obtenerClientes = async () => {
  const { data } = await api.get("/clientes");
  return data;
};
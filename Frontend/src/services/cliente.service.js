import api from "../api/axios";

export const obtenerClientes = async () => {
  const { data } = await api.get("/clientes");
  return data;
};

export const actualizarCliente = async (id, datos) => {
  const { data } = await api.put(`/clientes/${id}`, datos);
  return data;
};
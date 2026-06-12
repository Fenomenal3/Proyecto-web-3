import api from "../api/axios";

export const crearPedido = async (data) => {
  const { data: res } = await api.post("/pedidos", data);
  return res;
};

export const obtenerMisPedidos = async () => {
  const { data } = await api.get("/pedidos/mis-pedidos");
  return data;
};
export const actualizarEstadoPedido = async (id, estado) => {
  const { data } = await api.patch(`/pedidos/${id}/estado`, { estado });
  return data;
};
export const obtenerPedidos = async () => {
  const { data } = await api.get("/pedidos");
  return data;
};
import api from "../api/axios";

export const obtenerMisDirecciones = async () => {
  const { data } = await api.get("/direcciones/mis-direcciones");
  return data;
};

export const crearDireccion = async (data) => {
  const { data: res } = await api.post("/direcciones", data);
  return res;
};
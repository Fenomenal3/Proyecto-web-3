import api from "../api/axios";

export const registrar = async (datos) => {
  const { data } = await api.post("/auth/register", datos);
  return data;
};

export const obtenerPerfil = async () => {
  const { data } = await api.get("/clientes/mi-perfil");
  return data;
};
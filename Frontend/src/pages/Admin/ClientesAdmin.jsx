import { useEffect, useState } from "react";
import api from "../../api/axios";

function ClientesAdmin() {
  const [clientes, setClientes] = useState([]);

  const [mostrarModal, setMostrarModal] = useState(false);
  const [clienteEditando, setClienteEditando] = useState(null);

  const [formulario, setFormulario] = useState({
    nombres: "",
    apellidos: "",
    telefono: "",
    correo: "",
  });

  const cargarClientes = async () => {
    try {
      const { data } = await api.get("/clientes");
      setClientes(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const abrirEditar = (cliente) => {
    setClienteEditando(cliente);
    setFormulario({
      nombres: cliente.nombres,
      apellidos: cliente.apellidos,
      telefono: cliente.telefono,
      correo: cliente.correo,
    });
    setMostrarModal(true);
  };

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const guardarCambios = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/clientes/${clienteEditando.id_cliente}`, formulario);

      alert("Cliente actualizado");

      setMostrarModal(false);
      setClienteEditando(null);

      cargarClientes();
    } catch (error) {
      console.error(error);
      alert("Error al actualizar cliente");
    }
  };

  return (
    <div className="p-6 space-y-4">

      <h1 className="text-2xl font-bold">Clientes</h1>

      {/* TABLA */}
      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Correo</th>
              <th className="p-3 text-left">Teléfono</th>
              <th className="p-3 text-left">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map((c) => (
              <tr key={c.id_cliente} className="border-t">
                <td className="p-3">
                  {c.nombres} {c.apellidos}
                </td>
                <td className="p-3">{c.correo}</td>
                <td className="p-3">{c.telefono}</td>

                <td className="p-3">
                  <button
                    onClick={() => abrirEditar(c)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Editar Cliente</h2>

            <form onSubmit={guardarCambios} className="space-y-3">
              <input
                name="nombres"
                value={formulario.nombres}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                placeholder="Nombres"
              />

              <input
                name="apellidos"
                value={formulario.apellidos}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                placeholder="Apellidos"
              />

              <input
                name="telefono"
                value={formulario.telefono}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                placeholder="Teléfono"
              />

              <input
                name="correo"
                value={formulario.correo}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                placeholder="Correo"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setMostrarModal(false)}
                  className="px-3 py-1 border rounded"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Guardar
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default ClientesAdmin;
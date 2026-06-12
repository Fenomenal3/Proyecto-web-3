import { useEffect, useState } from "react";
import * as PedidoService from "../../services/pedido.service";

function PedidosAdmin() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = async () => {
    try {
      const data = await PedidoService.obtenerPedidos();
      setPedidos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const cambiarEstado = async (id, estado) => {
    try {
      await PedidoService.actualizarEstadoPedido(id, estado);
      cargarPedidos();
    } catch (error) {
      console.error(error);
      alert("Error al actualizar estado");
    }
  };
  if (loading) return <p className="p-6">Cargando pedidos...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Gestión de Pedidos</h1>

      <div className="space-y-4">
        {pedidos.map((p) => (
          <div key={p.id_pedido} className="bg-white shadow p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold">Pedido #{p.id_pedido}</p>
                <p>Total: Bs {p.total}</p>
              </div>

              <span className="text-sm px-3 py-1 rounded bg-gray-200">
                {p.estado}
              </span>
            </div>

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => cambiarEstado(p.id_pedido, "PENDIENTE")}
                className="bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Pendiente
              </button>

              <button
                onClick={() => cambiarEstado(p.id_pedido, "ENVIADO")}
                className="bg-blue-500 text-white px-2 py-1 rounded"
              >
                Enviado
              </button>

              <button
                onClick={() => cambiarEstado(p.id_pedido, "ENTREGADO")}
                className="bg-green-500 text-white px-2 py-1 rounded"
              >
                Entregado
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PedidosAdmin;

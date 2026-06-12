import { useEffect, useState } from "react";
import api from "../../api/axios";
import { ChevronDown, ChevronUp, Package } from "lucide-react";

function MisPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openPedido, setOpenPedido] = useState(null);
  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = async () => {
    try {
      const { data } = await api.get("/pedidos/mis-pedidos");
      console.log(data);
      setPedidos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const togglePedido = (id) => {
    setOpenPedido(openPedido === id ? null : id);
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case "PENDIENTE":
        return "bg-yellow-100 text-yellow-700";
      case "ENVIADO":
        return "bg-blue-100 text-blue-700";
      case "ENTREGADO":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Cargando pedidos...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Package /> Mis Pedidos
      </h1>

      {pedidos.length === 0 ? (
        <p>No tienes pedidos aún</p>
      ) : (
        <div className="space-y-4">
          {pedidos.map((pedido) => (
            <div
              key={pedido.id_pedido}
              className="bg-white shadow rounded-lg overflow-hidden"
            >
              {/* HEADER */}
              <div
                className="p-4 flex justify-between items-center cursor-pointer"
                onClick={() => togglePedido(pedido.id_pedido)}
              >
                <div>
                  <p className="font-bold">Pedido #{pedido.id_pedido}</p>

                  <p className="text-sm text-gray-500">
                    Total: Bs {pedido.total}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${getEstadoColor(
                      pedido.estado,
                    )}`}
                  >
                    {pedido.estado}
                  </span>

                  {openPedido === pedido.id_pedido ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </div>
              </div>

              {/* DETALLE EXPANDIBLE */}
              {openPedido === pedido.id_pedido && (
                <div className="border-t p-4 bg-gray-50">
                  <p className="font-semibold mb-2">Productos</p>

                  {pedido.detalles?.map((d, i) => (
                    <div key={i} className="flex justify-between text-sm py-1">
                      <span>{d.nombre_producto}</span>
                      <span>
                        {d.cantidad} x Bs {d.precio}
                      </span>
                    </div>
                  ))}

                  <div className="mt-3 text-sm text-gray-600">
                    <strong>Dirección:</strong> {pedido.departamento},{" "}
                    {pedido.ciudad}, {pedido.zona}, {pedido.direccion}
                  </div>

                  {pedido.referencia && (
                    <div className="text-sm text-gray-600">
                      <strong>Referencia:</strong> {pedido.referencia}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MisPedidos;

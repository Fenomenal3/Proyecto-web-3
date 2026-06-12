import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import * as DashboardService from "../../services/dashboard.service";

function Dashboard() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
const [mostrarModal, setMostrarModal] = useState(false);
const [clienteEditando, setClienteEditando] = useState(null);

const [formulario, setFormulario] = useState({
  nombres: "",
  apellidos: "",
  telefono: "",
});
  const cargarDatos = async () => {
    try {
      const [p, pe, c] = await Promise.all([
        DashboardService.obtenerProductos(),
        DashboardService.obtenerPedidos(),
        DashboardService.obtenerClientes(),
      ]);

      setProductos(p);
      setPedidos(pe);
      setClientes(c);
    } catch (error) {
      console.error("Error cargando dashboard:", error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);


  const totalVentas = pedidos.reduce(
    (acc, p) => acc + Number(p.total || 0),
    0
  );


  const pedidosPorEstado = () => {
    const estados = {};

    pedidos.forEach((p) => {
      estados[p.estado] = (estados[p.estado] || 0) + 1;
    });

    return Object.keys(estados).map((key) => ({
      estado: key,
      cantidad: estados[key],
    }));
  };

  const COLORS = ["#f59e0b", "#3b82f6", "#22c55e", "#ef4444"];

  return (
    <div className="space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded shadow">
          <h3>Productos</h3>
          <p className="text-2xl font-bold">{productos.length}</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h3>Pedidos</h3>
          <p className="text-2xl font-bold">{pedidos.length}</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h3>Clientes</h3>
          <p className="text-2xl font-bold">{clientes.length}</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h3>Ventas</h3>
          <p className="text-2xl font-bold">
            Bs {totalVentas}
          </p>
        </div>

      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">
          Pedidos por estado
        </h2>

        <div className="w-full h-[300px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pedidosPorEstado()}
                dataKey="cantidad"
                nameKey="estado"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pedidosPorEstado().map((_, i) => (
                  <Cell
                    key={i}
                    fill={COLORS[i % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
 
    </div>
  );
}

export default Dashboard;
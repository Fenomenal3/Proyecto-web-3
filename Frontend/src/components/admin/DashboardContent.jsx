import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
} from "lucide-react";

import StatsCard from "./StatsCard";

function DashboardContent() {
  return (
    <div className="space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatsCard
          titulo="Productos"
          valor="120"
          icono={<Package size={35} />}
        />

        <StatsCard
          titulo="Pedidos"
          valor="45"
          icono={<ShoppingCart size={35} />}
        />

        <StatsCard
          titulo="Clientes"
          valor="30"
          icono={<Users size={35} />}
        />

        <StatsCard
          titulo="Ventas"
          valor="Bs 8,500"
          icono={<DollarSign size={35} />}
        />

      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-bold mb-4">
          Últimos Pedidos
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">
                Pedido
              </th>

              <th className="text-left py-2">
                Cliente
              </th>

              <th className="text-left py-2">
                Estado
              </th>

              <th className="text-left py-2">
                Total
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>#1</td>
              <td>Juan Pérez</td>
              <td>PENDIENTE</td>
              <td>Bs 350</td>
            </tr>

            <tr>
              <td>#2</td>
              <td>María López</td>
              <td>ENVIADO</td>
              <td>Bs 420</td>
            </tr>
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default DashboardContent;
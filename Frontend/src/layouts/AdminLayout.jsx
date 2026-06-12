import { Link, Outlet } from "react-router-dom";
import { Package, ShoppingCart, Home,Users  } from "lucide-react";

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <aside className="w-64 bg-white shadow-md p-4">
        <h1 className="text-xl font-bold text-blue-600 mb-6">
          Admin Panel
        </h1>

        <nav className="space-y-3">

          <Link
            to="/admin"
            className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
          >
            <Home size={18} />
            Dashboard
          </Link>

          <Link
            to="/admin/productos"
            className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
          >
            <Package size={18} />
            Productos
          </Link>

          <Link
            to="/admin/pedidos"
            className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
          >
            <ShoppingCart size={18} />
            Pedidos
          </Link>
          <Link
            to="/admin/clientes"
            className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
          >
            <Users size={18} />
            Clientes
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;
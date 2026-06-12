import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
} from "lucide-react";

function AdminSidebar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-blue-600 text-white flex items-center gap-2 p-3 rounded"
      : "text-gray-300 hover:bg-slate-800 flex items-center gap-2 p-3 rounded";

  return (
    <aside className="w-64 bg-slate-900 text-white p-4">

      <h1 className="text-2xl font-bold text-blue-400 mb-8">
        Tapetes Store
      </h1>

      <nav className="space-y-2">

        <NavLink to="/admin" className={linkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/productos" className={linkClass}>
          <Package size={18} />
          Productos
        </NavLink>

        <NavLink to="/admin/pedidos" className={linkClass}>
          <ShoppingCart size={18} />
          Pedidos
        </NavLink>

      </nav>
    </aside>
  );
}

export default AdminSidebar;

import { Link } from "react-router-dom";
import { Home, Package, ShoppingCart, User, Store } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { usuario, logout } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-blue-600"
        >
          <Store size={22} />
          Tapetes Store
        </Link>

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
          <Link to="/" className="flex items-center gap-1 hover:text-blue-600">
            <Home size={18} />
            Inicio
          </Link>

          <Link
            to="/productos"
            className="flex items-center gap-1 hover:text-blue-600"
          >
            <Package size={18} />
            Productos
          </Link>

          <Link
            to="/carrito"
            className="flex items-center gap-1 hover:text-blue-600"
          >
            <ShoppingCart size={18} />
            Carrito
          </Link>
          <Link
            to="/mis-pedidos"
            className="flex items-center gap-1 hover:text-blue-600"
          >
            <Package size={18} />
            Mis Pedidos
          </Link>
        </div>

        {/* USER SECTION */}
        <div className="relative flex items-center gap-3">
          {usuario ? (
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              {/* BOTÓN USUARIO */}
              <div className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                <User size={18} />
                {usuario?.cliente?.nombres || usuario?.correo}
              </div>

              {/* DROPDOWN */}
              {open && (
                <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg border p-4 z-50">
                  <p className="font-bold text-gray-800">
                    {usuario?.cliente?.nombres || "Usuario"}
                  </p>

                  <p className="text-sm text-gray-500">{usuario?.correo}</p>

                  {usuario?.cliente?.telefono && (
                    <p className="text-sm text-gray-500">
                      📞 {usuario.cliente.telefono}
                    </p>
                  )}

                  <div className="mt-3 border-t pt-3">
                    <button
                      onClick={logout}
                      className="w-full bg-red-600 text-white py-1 rounded hover:bg-red-700"
                    >
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <User size={18} />
              Entrar
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

import { useAuth } from "../../context/AuthContext";

function AdminTopbar() {
  const { usuario } = useAuth();

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <h2 className="text-xl font-semibold">
        Panel Administrativo
      </h2>

      <div className="text-right">
        <p className="font-medium">
          {usuario?.correo}
        </p>
        <p className="text-sm text-gray-500">
          {usuario?.rol}
        </p>
      </div>

    </header>
  );
}

export default AdminTopbar;
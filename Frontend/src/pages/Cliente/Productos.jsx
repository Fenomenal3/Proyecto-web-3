import { useEffect, useState } from "react";
import * as ProductoService from "../../services/producto.service";
import { useCart } from "../../context/CartContext";

function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const data = await ProductoService.obtenerProductos();
      setProductos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-10">Cargando productos...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Catálogo de Productos</h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productos.map((p) => (
          <div
            key={p.id_producto}
            className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition"
          >
            {/* imagen */}
            <div className="h-40 bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400">Sin imagen</span>
            </div>

            {/* info */}
            <div className="p-4 space-y-2">
              <h2 className="font-semibold text-lg">{p.nombre}</h2>

              <p className="text-gray-500 text-sm">
                {p.marca_vehiculo} - {p.modelo_vehiculo}
              </p>

              <p className="text-blue-600 font-bold text-lg">Bs {p.precio}</p>

              <p className="text-sm text-gray-500">Stock: {p.stock}</p>

              <button
                onClick={() => addToCart(p)}
                className="w-full mt-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Agregar al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Productos;

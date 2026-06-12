import { useEffect, useState } from "react";
import * as ProductoService from "../../services/producto.service";

function ProductosAdmin() {
  const [productos, setProductos] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    marca_vehiculo: "",
    modelo_vehiculo: "",
    imagen: "",
    estado: "ACTIVO",
  });

  const [modoEdicion, setModoEdicion] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  const cargarProductos = async () => {
    try {
      const data = await ProductoService.obtenerProductos();
      setProductos(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const abrirModal = () => setMostrarModal(true);
  const cerrarModal = () => {
    setMostrarModal(false);
    setModoEdicion(false);
    setIdEditando(null);

    setFormulario({
      nombre: "",
      descripcion: "",
      precio: "",
      stock: "",
      estado: "ACTIVO",
    });
  };

  const editarProducto = (producto) => {
    setFormulario({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      estado: producto.estado,
    });

    setIdEditando(producto.id_producto);
    setModoEdicion(true);
    setMostrarModal(true);
  };

  const guardarProducto = async (e) => {
    e.preventDefault();

    try {
      if (modoEdicion) {
        await ProductoService.actualizarProducto(idEditando, formulario);
        alert("Producto actualizado");
      } else {
        await ProductoService.crearProducto(formulario);
        alert("Producto creado");
      }

      cerrarModal();
      cargarProductos();
    } catch (error) {
      console.error(error);
      alert("Error al guardar producto");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Productos</h1>

        <button
          onClick={abrirModal}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Crear producto
        </button>
      </div>

      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Nombre</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {productos.map((p) => (
              <tr key={p.id_producto} className="border-t">
                <td className="p-3">{p.nombre}</td>
                <td className="p-3">Bs {p.precio}</td>
                <td className="p-3">{p.stock}</td>

                <td className="p-3">
                  <span
                    className={
                      p.estado === "ACTIVO"
                        ? "text-green-600 font-bold"
                        : "text-red-600 font-bold"
                    }
                  >
                    {p.estado}
                  </span>
                </td>

                <td className="p-3">
                  <button
                    onClick={() => editarProducto(p)}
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg p-6 rounded">
            <h2 className="text-xl font-bold mb-4">
              {modoEdicion ? "Editar Producto" : "Crear Producto"}
            </h2>

            <form onSubmit={guardarProducto} className="space-y-3">
              <input
                name="nombre"
                placeholder="Nombre"
                value={formulario.nombre}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                name="descripcion"
                placeholder="Descripción"
                value={formulario.descripcion}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                name="precio"
                type="number"
                placeholder="Precio"
                value={formulario.precio}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                name="stock"
                type="number"
                placeholder="Stock"
                value={formulario.stock}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <select
                name="estado"
                value={formulario.estado}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              >
                <option value="ACTIVO">ACTIVO</option>
                <option value="INACTIVO">INACTIVO</option>
              </select>
              <input
                name="marca_vehiculo"
                placeholder="Marca vehículo"
                value={formulario.marca_vehiculo}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                name="modelo_vehiculo"
                placeholder="Modelo vehículo"
                value={formulario.modelo_vehiculo}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                name="imagen"
                placeholder="URL de imagen"
                value={formulario.imagen}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={cerrarModal}
                  className="px-4 py-2 border rounded"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded"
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

export default ProductosAdmin;

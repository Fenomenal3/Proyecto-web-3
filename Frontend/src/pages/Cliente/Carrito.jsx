import { useCart } from "../../context/CartContext";
import * as PedidoService from "../../services/pedido.service";
import { useEffect, useState } from "react";
import * as DireccionService from "../../services/direccion.service";

function Carrito() {
  const [direcciones, setDirecciones] = useState([]);
  const [direccionSeleccionada, setDireccionSeleccionada] = useState("");

  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();


  const realizarPedido = async () => {
    try {
      if (!direccionSeleccionada) {
        alert("Seleccione una dirección");
        return;
      }

      const pedido = {
        id_direccion: direccionSeleccionada,
        productos: cart.map((item) => ({
          id_producto: item.id_producto,
          cantidad: item.cantidad,
        })),
      };

      await PedidoService.crearPedido(pedido);

      alert("Pedido enviado correctamente");

      clearCart();
    } catch (error) {
      console.error(error);
      alert("Error al enviar pedido");
    }
  };


  const cargarDirecciones = async () => {
    try {
      const data = await DireccionService.obtenerMisDirecciones();

      setDirecciones(data);

      if (data.length > 0) {
        setDireccionSeleccionada(data[0].id_direccion);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarDirecciones();
  }, []);


  const [mostrarFormDireccion, setMostrarFormDireccion] = useState(false);

  const [nuevaDireccion, setNuevaDireccion] = useState({
    departamento: "",
    ciudad: "",
    zona: "",
    direccion: "",
    referencia: "",
  });

  const handleDireccionChange = (e) => {
    setNuevaDireccion({
      ...nuevaDireccion,
      [e.target.name]: e.target.value,
    });
  };

  const guardarDireccion = async () => {
    try {
      const data = await DireccionService.crearDireccion(nuevaDireccion);

      setDirecciones((prev) => [...prev, data]);
      setDireccionSeleccionada(data.id_direccion);

      setMostrarFormDireccion(false);

      setNuevaDireccion({
        departamento: "",
        ciudad: "",
        zona: "",
        direccion: "",
        referencia: "",
      });

      alert("Dirección agregada correctamente");
    } catch (error) {
      console.error(error);
      alert("Error al agregar dirección");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Mi Carrito</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-3">Dirección de entrega</h2>

        {direcciones.length === 0 ? (
          <p className="text-red-500">No tienes direcciones registradas.</p>
        ) : (
          <select
            value={direccionSeleccionada}
            onChange={(e) =>
              setDireccionSeleccionada(Number(e.target.value))
            }
            className="w-full border p-2 rounded"
          >
            {direcciones.map((dir) => (
              <option key={dir.id_direccion} value={dir.id_direccion}>
                {dir.departamento} - {dir.ciudad} - {dir.zona}
              </option>
            ))}
          </select>
        )}

        <button
          onClick={() =>
            setMostrarFormDireccion(!mostrarFormDireccion)
          }
          className="mt-2 text-blue-600 hover:underline"
        >
          + Agregar nueva dirección
        </button>

        {mostrarFormDireccion && (
          <div className="mt-4 space-y-2 border p-3 rounded bg-gray-50">
            <input
              name="departamento"
              placeholder="Departamento"
              className="w-full border p-2 rounded"
              onChange={handleDireccionChange}
            />

            <input
              name="ciudad"
              placeholder="Ciudad"
              className="w-full border p-2 rounded"
              onChange={handleDireccionChange}
            />

            <input
              name="zona"
              placeholder="Zona"
              className="w-full border p-2 rounded"
              onChange={handleDireccionChange}
            />

            <input
              name="direccion"
              placeholder="Dirección"
              className="w-full border p-2 rounded"
              onChange={handleDireccionChange}
            />

            <input
              name="referencia"
              placeholder="Referencia"
              className="w-full border p-2 rounded"
              onChange={handleDireccionChange}
            />

            <button
              onClick={guardarDireccion}
              className="w-full bg-green-600 text-white py-2 rounded"
            >
              Guardar dirección
            </button>
          </div>
        )}
      </div>

      {cart.length === 0 ? (
        <p>Carrito vacío</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id_producto}
              className="flex justify-between items-center bg-white p-3 mb-2 rounded"
            >
              <div>
                <p className="font-bold">{item.nombre}</p>
                <p>Bs {item.precio}</p>
              </div>

              <input
                type="number"
                min="1"
                value={item.cantidad}
                onChange={(e) =>
                  updateQuantity(
                    item.id_producto,
                    Number(e.target.value)
                  )
                }
                className="w-16 border p-1"
              />

              <button
                onClick={() =>
                  removeFromCart(item.id_producto)
                }
                className="text-red-600"
              >
                Eliminar
              </button>
            </div>
          ))}

          <div className="mt-6 bg-white p-4 rounded shadow flex justify-between items-center">
            <div className="text-lg font-bold">
              Total: Bs {total}
            </div>

            <button
              onClick={clearCart}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Vaciar carrito
            </button>

            <button
              onClick={realizarPedido}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Realizar Pedido
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrito;
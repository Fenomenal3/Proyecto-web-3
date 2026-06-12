import { useCart } from "../../context/CartContext";
import { useState } from "react";
import * as PedidoService from "../../services/pedido.service";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    direccion: "",
    telefono: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckout = async () => {
    try {
      setLoading(true);

      // 🔥 construimos pedido
      const pedido = {
        direccion: form.direccion,
        telefono: form.telefono,
        total,
        estado: "PENDIENTE",
        detalles: cart.map((item) => ({
          id_producto: item.id_producto,
          cantidad: item.cantidad,
          precio: item.precio,
        })),
      };

      await PedidoService.crearPedido(pedido);

      clearCart();

      alert("Pedido creado correctamente");

      navigate("/mis-pedidos");

    } catch (error) {
      console.error(error);
      alert("Error al crear pedido");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">
        Checkout
      </h1>

      {/* FORM */}
      <div className="bg-white p-4 rounded shadow space-y-4">

        <input
          name="direccion"
          placeholder="Dirección de entrega"
          className="w-full border p-2"
          onChange={handleChange}
        />

        <input
          name="telefono"
          placeholder="Teléfono"
          className="w-full border p-2"
          onChange={handleChange}
        />

      </div>

      {/* RESUMEN */}
      <div className="mt-6 bg-white p-4 rounded shadow">

        <h2 className="font-bold mb-2">Resumen</h2>

        {cart.map((item) => (
          <div key={item.id_producto} className="flex justify-between">
            <span>{item.nombre}</span>
            <span>{item.cantidad} x Bs {item.precio}</span>
          </div>
        ))}

        <hr className="my-2" />

        <div className="font-bold">
          Total: Bs {total}
        </div>

      </div>

      {/* BOTÓN */}
      <button
        onClick={handleCheckout}
        disabled={loading || cart.length === 0}
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded"
      >
        {loading ? "Procesando..." : "Confirmar pedido"}
      </button>

    </div>
  );
}

export default Checkout;
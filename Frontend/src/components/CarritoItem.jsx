import { useCart } from "../context/CartContext";

function CarritoItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex justify-between items-center bg-white p-3 mb-2 rounded shadow">

      {/* INFO PRODUCTO */}
      <div>
        <p className="font-bold">
          {item.nombre}
        </p>

        <p className="text-sm text-gray-500">
          Bs {item.precio}
        </p>
      </div>

      {/* CANTIDAD */}
      <div className="flex items-center gap-2">

        <button
          onClick={() =>
            updateQuantity(
              item.id_producto,
              Math.max(1, item.cantidad - 1)
            )
          }
          className="px-2 bg-gray-200 rounded"
        >
          -
        </button>

        <span>{item.cantidad}</span>

        <button
          onClick={() =>
            updateQuantity(
              item.id_producto,
              item.cantidad + 1
            )
          }
          className="px-2 bg-gray-200 rounded"
        >
          +
        </button>

      </div>

      {/* SUBTOTAL */}
      <p className="font-semibold">
        Bs {(item.precio * item.cantidad).toFixed(2)}
      </p>

      {/* ELIMINAR */}
      <button
        onClick={() =>
          removeFromCart(item.id_producto)
        }
        className="text-red-600 hover:underline"
      >
        Eliminar
      </button>

    </div>
  );
}

export default CartItem;
function ProductoCard({ producto }) {

  if (!producto) {
    return null;
  }

  return (
    <div className="bg-white shadow rounded-lg p-4">

      <img
        src={producto.imagen || "/sin-imagen.png"}
        alt={producto.nombre}
        className="w-full h-40 object-cover rounded"
      />

      <h3 className="font-bold mt-2">
        {producto.nombre}
      </h3>

      <p className="text-slate-500">
        Bs {producto.precio}
      </p>

      <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded">
        Agregar al carrito
      </button>

    </div>
  );
}

export default ProductoCard;
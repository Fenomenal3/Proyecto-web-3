import ProductCard from "./ProductoCard";

function ProductosDestacados() {
  const productos = [
    {
      id_producto: 1,
      nombre: "Tapete Toyota Corolla",
      descripcion: "Tapete premium resistente al agua.",
      precio: 250,
      stock: 20,
      marca_vehiculo: "Toyota",
      imagen:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
    },
    {
      id_producto: 2,
      nombre: "Tapete Nissan Versa",
      descripcion: "Diseño elegante y duradero.",
      precio: 280,
      stock: 15,
      marca_vehiculo: "Nissan",
      imagen:
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800",
    },
    {
      id_producto: 3,
      nombre: "Tapete Suzuki Swift",
      descripcion: "Protección completa para interiores.",
      precio: 220,
      stock: 10,
      marca_vehiculo: "Suzuki",
      imagen:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold">
          Productos Destacados
        </h2>

        <p className="text-gray-600 mt-3">
          Los tapetes más vendidos por nuestros clientes.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map((producto) => (
          <ProductCard
            key={producto.id_producto}
            producto={producto}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductosDestacados;
function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Texto */}
          <div>
            <span className="bg-blue-500 px-4 py-1 rounded-full text-sm">
              Calidad Premium
            </span>

            <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
              Tapetes para tu vehículo con máxima protección
            </h1>

            <p className="mt-6 text-lg text-blue-100">
              Encuentra tapetes personalizados para diferentes
              marcas y modelos. Protección, elegancia y durabilidad
              para tu automóvil.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <button className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                Ver Productos
              </button>

              <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition">
                Contactar
              </button>
            </div>
          </div>

          {/* Imagen */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
              alt="Vehículo"
              className="rounded-2xl shadow-2xl w-full max-w-lg"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
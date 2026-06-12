function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-3 gap-8">

          <div>
            <h2 className="text-2xl font-bold">
                Tapetes Store
            </h2>
            <p className="mt-3 text-gray-400">
              Especialistas en tapetes automotrices de alta calidad
              para diferentes marcas y modelos de vehículos.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">
              Enlaces
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition"
                >
                  Inicio
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-white transition"
                >
                  Productos
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-white transition"
                >
                  Mis Pedidos
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-white transition"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">
              Contacto
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>📍 La Paz, Bolivia</li>
              <li>📞 +591 73571651</li>
              <li>✉ contacto@tapeteStore.com</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500">
          © {new Date().getFullYear()} Tapetes Store.
          Todos los derechos reservados.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
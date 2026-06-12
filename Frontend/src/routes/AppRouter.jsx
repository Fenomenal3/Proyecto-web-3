import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Registro from "../pages/auth/Registro";

import Home from "../pages/cliente/Home";
import Productos from "../pages/cliente/Productos";
import ProductoDetalle from "../pages/cliente/ProductoDetalle";
import Carrito from "../pages/cliente/Carrito";
import Checkout from "../pages/cliente/Checkout";
import MisPedidos from "../pages/cliente/MisPedidos";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/Admin/Dashboard";
import ProductosAdmin from "../pages/Admin/ProductosAdmin";
import PedidosAdmin from "../pages/Admin/PedidosAdmin";
import ClienteLayout from "../layouts/ClienteLayout";
import ClientesAdmin from "../pages/Admin/ClientesAdmin";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* CLIENTE CON LAYOUT */}
        <Route element={<ClienteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/mis-pedidos" element={<MisPedidos />} />
        </Route>

        {/* ADMIN (luego lo protegemos) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="productos" element={<ProductosAdmin />} />
          <Route path="pedidos" element={<PedidosAdmin />} />
          <Route path="clientes" element={<ClientesAdmin />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;

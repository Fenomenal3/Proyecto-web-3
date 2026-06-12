import * as PedidoModel from "../models/pedido.model.js";
import * as DetallePedidoModel from "../models/detallePedido.model.js";
import * as ClienteModel from "../models/cliente.model.js";
import * as DireccionModel from "../models/direccion.model.js";
import * as ProductoModel from "../models/producto.model.js";

export const obtenerPedidos = async () => {
  return await PedidoModel.obtenerPedidos();
};

export const obtenerPedido = async (id) => {
  const pedido = await PedidoModel.obtenerPedido(id);

  if (!pedido) {
    throw new Error("Pedido no encontrado");
  }

  const detalles = await DetallePedidoModel.obtenerDetallesPedido(id);

  return {
    ...pedido,
    productos: detalles,
  };
};

export const crearPedido = async (id_usuario, { id_direccion, productos }) => {
  const cliente = await ClienteModel.obtenerPorUsuario(id_usuario);

  if (!cliente) {
    throw new Error("Cliente no encontrado");
  }

  const direcciones = await DireccionModel.obtenerPorUsuario(id_usuario);

  const direccion = direcciones.find((d) => d.id_direccion == id_direccion);

  if (!direccion) {
    throw new Error("La dirección no pertenece al cliente");
  }

  let total = 0;

  const detalles = [];

  for (const item of productos) {
    const producto = await ProductoModel.obtenerProducto(item.id_producto);

    if (!producto) {
      throw new Error(`Producto ${item.id_producto} no encontrado`);
    }

    if (producto.stock < item.cantidad) {
      throw new Error(`Stock insuficiente para ${producto.nombre}`);
    }

    const subtotal = Number(producto.precio) * item.cantidad;

    total += subtotal;

    detalles.push({
      id_producto: producto.id_producto,

      cantidad: item.cantidad,

      precio_unitario: producto.precio,

      subtotal,
    });
  }

  const pedido = await PedidoModel.crearPedido({
    id_cliente: cliente.id_cliente,

    id_direccion,

    total,
  });

  for (const detalle of detalles) {
    await DetallePedidoModel.crearDetallePedido({
      id_pedido: pedido.id_pedido,

      id_producto: detalle.id_producto,

      cantidad: detalle.cantidad,

      precio_unitario: detalle.precio_unitario,

      subtotal: detalle.subtotal,
    });

    const producto = await ProductoModel.obtenerProducto(detalle.id_producto);

    await ProductoModel.actualizarStock(
      producto.id_producto,
      producto.stock - detalle.cantidad,
    );
  }

  return pedido;
};

export const actualizarEstadoPedido = async (id, datos) => {
  const estadosValidos = [
    "PENDIENTE",
    "PAGADO",
    "ENVIADO",
    "ENTREGADO",
    "CANCELADO",
  ];

  if (!estadosValidos.includes(datos.estado)) {
    throw new Error("Estado no válido");
  }

  return await PedidoModel.actualizarEstadoPedido(id, datos);
};
export const obtenerMisPedidos = async (id_usuario) => {
  const cliente = await ClienteModel.obtenerPorUsuario(id_usuario);

  if (!cliente) {
    throw new Error("Cliente no encontrado");
  }

  return await PedidoModel.obtenerPedidosPorCliente(cliente.id_cliente);
};

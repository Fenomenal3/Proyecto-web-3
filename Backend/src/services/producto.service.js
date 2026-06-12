import * as ProductoModel from '../models/producto.model.js';

export const obtenerProductos = async () => {
    return await ProductoModel.obtenerProductos();
};

export const obtenerProducto = async (id) => {
    return await ProductoModel.obtenerProducto(id);
};

export const crearProducto = async (datos) => {
    return await ProductoModel.crearProducto(datos);
};

export const actualizarProducto = async (id, datos) => {
    const productoActual = await ProductoModel.obtenerProducto(id);
    return await ProductoModel.actualizarProducto(id, {
            nombre:
                datos.nombre ??
                productoActual.nombre,

            descripcion:
                datos.descripcion ??
                productoActual.descripcion,

            precio:
                datos.precio ??
                productoActual.precio,

            stock:
                datos.stock ??
                productoActual.stock,

            marca_vehiculo:
                datos.marca_vehiculo ??
                productoActual.marca_vehiculo,

            modelo_vehiculo:
                datos.modelo_vehiculo ??
                productoActual.modelo_vehiculo,

            imagen:
                datos.imagen ??
                productoActual.imagen,

            estado:
                datos.estado ??
                productoActual.estado
        }
    );
};

export const eliminarProducto = async (id) => {
    return await ProductoModel.eliminarProducto(id);
};
import * as ProductoService from '../services/producto.service.js';

export const obtenerProductos = async (req, res, next) => {
    try {
        const productos = await ProductoService.obtenerProductos();

        res.status(200).json(productos);
    } catch (error) {
        next(error);
    }
};

export const obtenerProducto = async (req, res, next) => {
    try {
        const producto = await ProductoService.obtenerProducto(
            req.params.id
        );

        res.status(200).json(producto);
    } catch (error) {
        next(error);
    }
};

export const crearProducto = async (req, res, next) => {
    try {
        console.log(req.body);
        const producto = await ProductoService.crearProducto(req.body);

        res.status(201).json(producto);
    } catch (error) {
        next(error);
    }
};

export const actualizarProducto = async (req, res, next) => {
    try {
        const producto = await ProductoService.actualizarProducto(
            req.params.id,
            req.body
        );

        res.status(200).json(producto);
    } catch (error) {
        next(error);
    }
};

export const eliminarProducto = async (req, res, next) => {
    try {
        await ProductoService.eliminarProducto(req.params.id);

        res.status(200).json({
            mensaje: 'Producto eliminado correctamente'
        });
    } catch (error) {
        next(error);
    }
};
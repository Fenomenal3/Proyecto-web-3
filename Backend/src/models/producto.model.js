import { pool } from "../config/database.js";

export const obtenerProductos = async () => {
  const { rows } = await pool.query("SELECT * FROM productos");

  return rows;
};

export const obtenerProducto = async (id) => {
  const { rows } = await pool.query(
    "SELECT * FROM productos WHERE id_producto=$1",
    [id],
  );

  return rows[0];
};

export const crearProducto = async (producto) => {
  const {
    nombre,
    descripcion,
    precio,
    stock,
    marca_vehiculo,
    modelo_vehiculo,
    imagen,
    estado,
  } = producto;

  const { rows } = await pool.query(
    `
        INSERT INTO productos
        (
            nombre,
            descripcion,
            precio,
            stock,
            marca_vehiculo,
            modelo_vehiculo,
            imagen,
            estado
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *
        `,
    [
      nombre,
      descripcion,
      precio,
      stock,
      marca_vehiculo,
      modelo_vehiculo,
      imagen,
      estado,
    ],
  );

  return rows[0];
};

export const actualizarProducto = async (id, producto) => {
  const {
    nombre,
    descripcion,
    precio,
    stock,
    marca_vehiculo,
    modelo_vehiculo,
    imagen,
    estado,
  } = producto;

  const { rows } = await pool.query(
    `
        UPDATE productos
        SET nombre=$1,
            descripcion=$2,
            precio=$3,
            stock=$4,
            marca_vehiculo=$5,
            modelo_vehiculo=$6,
            imagen=$7,
            estado=$8
        WHERE id_producto=$9
        RETURNING *
        `,
    [
      nombre,
      descripcion,
      precio,
      stock,
      marca_vehiculo,
      modelo_vehiculo,
      imagen,
      estado,
      id,
    ],
  );

  return rows[0];
};
export const actualizarStock = async (id_producto, stock) => {
  const { rows } = await pool.query(
    `
        UPDATE productos
        SET stock = $1
        WHERE id_producto = $2
        RETURNING *
        `,
    [stock, id_producto],
  );

  return rows[0];
};
export const eliminarProducto = async (id) => {
  await pool.query("DELETE FROM productos WHERE id_producto=$1", [id]);
};

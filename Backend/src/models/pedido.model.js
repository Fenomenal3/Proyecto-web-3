
import { pool } from "../config/database.js";

export const obtenerPedidos = async () => {
  const { rows } = await pool.query("SELECT * FROM pedidos");

  return rows;
};

export const obtenerPedido = async (id) => {
  const { rows } = await pool.query(
    "SELECT * FROM pedidos WHERE id_pedido=$1",
    [id],
  );

  return rows[0];
};

export const crearPedido = async ({ id_cliente, id_direccion, total }) => {
  const { rows } = await pool.query(
    `
        INSERT INTO pedidos
        (
            id_cliente,
            id_direccion,
            total
        )
        VALUES ($1,$2,$3)
        RETURNING *
        `,
    [id_cliente, id_direccion, total],
  );

  return rows[0];
};
export const obtenerPedidosPorCliente = async (id_cliente) => {
  const { rows } = await pool.query(
    `
    SELECT
      p.*,
      d.departamento,
      d.ciudad,
      d.zona,
      d.direccion,
      d.referencia
    FROM pedidos p
    INNER JOIN direcciones_envio d
      ON p.id_direccion = d.id_direccion
    WHERE p.id_cliente = $1
    ORDER BY p.fecha_pedido DESC
    `,
    [id_cliente]
  );

  return rows;
};

export const eliminarPedido = async (id) => {
  await pool.query(
    `
        DELETE FROM pedidos
        WHERE id_pedido = $1
        `,
    [id],
  );
};
export const actualizarEstadoPedido = async (id, { estado }) => {
  const { rows } = await pool.query(
    `
        UPDATE pedidos
        SET estado=$1
        WHERE id_pedido=$2
        RETURNING *
        `,
    [estado, id],
  );

  return rows[0];
};

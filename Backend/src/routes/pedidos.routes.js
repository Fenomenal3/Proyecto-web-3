import { Router } from "express";

import {
  obtenerPedidos,
  obtenerPedido,
  obtenerMisPedidos,
  crearPedido,
  actualizarEstadoPedido,
} from "../controllers/pedidos.controller.js";

import { verificarToken } from "../middlewares/auth.middleware.js";
import { verificarRol } from "../middlewares/rol.middleware.js";

const router = Router();

//cliente
router.post("/", verificarToken, crearPedido);
router.get( '/mis-pedidos', verificarToken, obtenerMisPedidos);
// administrador
router.get("/", verificarToken, verificarRol("Administrador"), obtenerPedidos);
router.get( "/:id", verificarToken, verificarRol("Administrador"), obtenerPedido);
router.patch( "/:id/estado", verificarToken, verificarRol("Administrador"), actualizarEstadoPedido);

export default router;

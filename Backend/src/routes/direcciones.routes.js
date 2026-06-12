import { Router } from "express";

import {
  obtenerDirecciones,
  obtenerDireccion,
  obtenerMisDirecciones,
  crearDireccion,
  actualizarDireccion,
  actualizarMiDireccion,
  eliminarDireccion,
  eliminarMiDireccion,
} from "../controllers/direcciones.controller.js";

import { verificarToken } from "../middlewares/auth.middleware.js";
import { verificarRol } from "../middlewares/rol.middleware.js";

const router = Router();

// CLIENTE
router.get("/mis-direcciones", verificarToken, obtenerMisDirecciones);

router.post("/", verificarToken, crearDireccion);

router.patch("/mis-direcciones/:id", verificarToken, actualizarMiDireccion);

router.delete("/mis-direcciones/:id", verificarToken, eliminarMiDireccion);

// ADMIN
router.get("/",verificarToken,verificarRol("Administrador"),obtenerDirecciones,);

router.get("/:id",verificarToken,verificarRol("Administrador"),obtenerDireccion,);

router.patch("/:id",verificarToken,verificarRol("Administrador"),actualizarDireccion,);

router.delete("/:id",verificarToken,verificarRol("Administrador"),eliminarDireccion,);
export default router;

import { Router } from "express";
import { crearSensorController } from "../factories/factory.js";

const router = Router();
const sensorController = crearSensorController();

router.post("/lecturas", sensorController.crearLectura);
router.get("/sensores", sensorController.obtenerSensores);
router.get("/alertas", sensorController.obtenerAlertas);

export default router;

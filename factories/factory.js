import SensorDaoMemoria from "../daos/SensorDaoMemoria.js";
import AlertaDaoMemoria from "../daos/AlertaDaoMemoria.js";
import MailService from "../services/MailService.js";
import RegistrarLectura from "../casosDeUso/RegistrarLectura.js";
import ListarSensores from "../casosDeUso/ListarSensores.js";
import ListarAlertas from "../casosDeUso/ListarAlertas.js";
import SensorController from "../controllers/SensorController.js";

let sensorDao;
let alertaDao;
let mailService;
let sensorController;

function crearSensorDao() {
  if (!sensorDao) {
    sensorDao = new SensorDaoMemoria();
  }
  return sensorDao;
}

function crearAlertaDao() {
  if (!alertaDao) {
    alertaDao = new AlertaDaoMemoria();
  }
  return alertaDao;
}

function crearMailService() {
  if (!mailService) {
    mailService = new MailService();
  }
  return mailService;
}

export function crearSensorController() {
  if (!sensorController) {
    const registrarLectura = new RegistrarLectura(
      crearSensorDao(),
      crearAlertaDao(),
      crearMailService()
    );
    const listarSensores = new ListarSensores(crearSensorDao());
    const listarAlertas = new ListarAlertas(crearAlertaDao());
    sensorController = new SensorController(
      registrarLectura,
      listarSensores,
      listarAlertas
    );
  }
  return sensorController;
}

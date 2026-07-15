import Sensor from "../models/Sensor.js";
import Alerta from "../models/Alerta.js";

const TIPOS_VALIDOS = ["TEMPERATURA", "HUMEDAD", "CO2"];

const UMBRALES = {
  TEMPERATURA: { supera: (valor) => valor > 35, mensaje: "TEMPERATURA alta" },
  HUMEDAD: { supera: (valor) => valor < 20, mensaje: "HUMEDAD baja" },
  CO2: { supera: (valor) => valor > 1000, mensaje: "CO2 alto" },
};

class RegistrarLectura {
  constructor(sensorDao, alertaDao, mailService) {
    this.sensorDao = sensorDao;
    this.alertaDao = alertaDao;
    this.mailService = mailService;
  }

  #validar = ({ id, tipo, valor, timestamp }) => {
    if (typeof id !== "string" || !/^[a-zA-Z0-9]{8}$/.test(id)) {
      throw new Error("id debe tener exactamente 8 caracteres alfanumericos");
    }
    if (!TIPOS_VALIDOS.includes(tipo)) {
      throw new Error("tipo debe ser uno de: TEMPERATURA, HUMEDAD, CO2");
    }
    if (typeof valor !== "number" || Number.isNaN(valor)) {
      throw new Error("valor debe ser un numero valido");
    }
    if (typeof timestamp !== "string") {
      throw new Error("timestamp debe ser un string");
    }
  };

  ejecutar = async (lectura) => {
    this.#validar(lectura);

    const { id, tipo, valor, timestamp } = lectura;
    const sensor = new Sensor(id, tipo, valor, timestamp);
    await this.sensorDao.guardar(sensor);

    const umbral = UMBRALES[tipo];
    if (umbral.supera(valor)) {
      const alerta = new Alerta(id, tipo, valor, timestamp, umbral.mensaje);
      await this.alertaDao.guardar(alerta);
      await this.mailService.enviarAlerta(alerta);
      return { ...sensor, alerta: alerta.alerta };
    }

    await this.alertaDao.eliminarPorSensor(id);
    return { ...sensor, alerta: null };
  };
}

export default RegistrarLectura;

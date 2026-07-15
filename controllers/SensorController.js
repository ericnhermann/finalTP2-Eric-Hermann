class SensorController {
  constructor(registrarLectura, listarSensores, listarAlertas) {
    this.registrarLectura = registrarLectura;
    this.listarSensores = listarSensores;
    this.listarAlertas = listarAlertas;
  }

  crearLectura = async (req, res) => {
    try {
      const resultado = await this.registrarLectura.ejecutar(req.body);
      res.status(201).json(resultado);
    } catch (error) {
      res.status(400).json({ errorMsg: error.message });
    }
  };

  obtenerSensores = async (req, res) => {
    try {
      const sensores = await this.listarSensores.ejecutar();
      res.status(200).json(sensores);
    } catch (error) {
      res.status(500).json({ errorMsg: error.message });
    }
  };

  obtenerAlertas = async (req, res) => {
    try {
      const alertas = await this.listarAlertas.ejecutar();
      res.status(200).json(alertas);
    } catch (error) {
      res.status(500).json({ errorMsg: error.message });
    }
  };
}

export default SensorController;

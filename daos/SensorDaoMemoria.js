class SensorDaoMemoria {
  #sensores = [];

  guardar = async (sensor) => {
    const indice = this.#sensores.findIndex((s) => s.id === sensor.id);
    if (indice >= 0) {
      this.#sensores[indice] = sensor;
    } else {
      this.#sensores.push(sensor);
    }
    return sensor;
  };

  obtenerTodos = async () => {
    return [...this.#sensores];
  };
}

export default SensorDaoMemoria;

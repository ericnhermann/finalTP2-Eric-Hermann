class AlertaDaoMemoria {
  #alertas = [];

  guardar = async (alerta) => {
    const indice = this.#alertas.findIndex((a) => a.id === alerta.id);
    if (indice >= 0) {
      this.#alertas[indice] = alerta;
    } else {
      this.#alertas.push(alerta);
    }
    return alerta;
  };

  eliminarPorSensor = async (id) => {
    this.#alertas = this.#alertas.filter((a) => a.id !== id);
  };

  obtenerTodas = async () => {
    return [...this.#alertas];
  };
}

export default AlertaDaoMemoria;

class ListarSensores {
  constructor(sensorDao) {
    this.sensorDao = sensorDao;
  }

  ejecutar = async () => {
    return this.sensorDao.obtenerTodos();
  };
}

export default ListarSensores;

class ListarAlertas {
  constructor(alertaDao) {
    this.alertaDao = alertaDao;
  }

  ejecutar = async () => {
    return this.alertaDao.obtenerTodas();
  };
}

export default ListarAlertas;

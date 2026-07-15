class MailService {
  enviarAlerta = async (alerta) => {
    console.log(
      `[MAIL] Enviando aviso a mantenimiento: sensor ${alerta.id} - ${alerta.alerta} (valor: ${alerta.valor})`
    );
  };
}

export default MailService;

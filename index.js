import express from "express";
import router from "./routes/routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);

app.use((req, res) => {
  res.status(404).json({ errorMsg: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
  res.status(400).json({ errorMsg: "JSON invalido en el cuerpo de la peticion" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

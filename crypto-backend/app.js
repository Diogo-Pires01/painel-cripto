const express = require("express");
const cors = require("cors");
const cryptoDataRoutes = require("./routes/cryptoData.routes");
const cryptoInvestmentRoutes = require("./routes/cryptoInvestment.routes");

const controller = require("./controllers/cryptoData.controller");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/cryptoData", cryptoDataRoutes);
app.use("/cryptoInvestments", cryptoInvestmentRoutes);

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));

setInterval(async () => {
  try {
    await controller.runFetchAndStore();
    console.log("Fetch automático executado!")
  } catch (err) {
    console.error("Erro no fetch automático:", err.message);
  }
}, 300000); 
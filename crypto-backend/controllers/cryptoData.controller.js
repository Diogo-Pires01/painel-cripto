const connectDB = require("../db/conn");
const connection = connectDB();

const CryptoData = require("../models/cryptoData.model");
const {
  fetchCryptoDataAndSave,
  getHistory,
} = require("../services/cryptoData.service");

module.exports = {
  async runFetchAndStore() {
    return await fetchCryptoDataAndSave();
  },
  
  async fetchAndStore(req, res) {
    try {
      const data = await fetchCryptoDataAndSave();
      res.status(201).json({
        message: "Dados buscados e salvos com sucesso!",
        data,
      });
    } catch (err) {
      res.status(500).json({ error: "Erro ao buscar/salvar dados" });
    }
  },

  async getHistory(req, res) {
    try {
      const { coin } = req.params;

      const historico = await getHistory(coin);

      res.json(historico);
    } catch (error) {
      console.error("Erro ao buscar histórico:", error);
      res.status(500).json({ error: "Erro ao buscar histórico" });
    }
  },

  findAll(req, res) {
    CryptoData.findAll((err, rows) => {
      if (err) return res.status(500).send(err);
      res.status(200).json(rows);
    });
  },

  getByCoin(req, res) {
    const coin = req.params.coin;

    CryptoData.getByCoin(coin, (err, result) => {
      if (err) return res.status(500).send(err);
      res.send(result.reverse());
    });
  },

  delete(req, res) {
    CryptoData.delete(req.params.id, (err, result) => {
      if (err) return res.status(500).send(err);

      if (result.affectedRows === 0)
        return res.status(404).json({ error: "Registro não encontrado" });

      res.json({ message: "Registro removido com sucesso" });
    });
  },

  deleteAll(req, res) {
    const sql = "DELETE FROM cryptoData";
    connection.query(sql, (err, result) => {
      if (err) return res.status(500).send(err);

      res.send({
        message: "Todos os registros foram deletados.",
        affectedRows: result.affectedRows,
      });
    });
  },
};

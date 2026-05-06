const CryptoInvestment = require("../models/cryptoInvestment.model");

const cryptoInvestmentController = {
  // Criar novo investimento
  create(req, res) {
    const { valor_investido, cripto, quantidade, preco_now } = req.body;

    if (!valor_investido || !cripto || !quantidade || !preco_now) {
      return res.status(400).json({ error: "Dados incompletos." });
    }

    CryptoInvestment.create(
      { valor_investido, cripto, quantidade, preco_now },
      (err, result) => {
        if (err) {
          return res.status(500).json({ error: "Erro ao salvar no banco." });
        }

        res.status(201).json({
          message: "Investimento registrado com sucesso!",
          id: result.insertId,
        });
      }
    );
  },

  // Buscar todos os investimentos
  findAll(req, res) {
    CryptoInvestment.findAll((err, data) => {
      if (err) {
        return res.status(500).json({ error: "Erro ao buscar dados." });
      }

      res.json(data);
    });
  },

  // Buscar total investido
  getTotalInvested(req, res) {
    CryptoInvestment.getTotalInvested((err, results) => {
      if (err) {
        return res
          .status(500)
          .json({ error: "Erro ao buscar total investido." });
      }
      const total = results[0].total_investido || 0;

      res.json({ total });
    });
  },
};

module.exports = cryptoInvestmentController;

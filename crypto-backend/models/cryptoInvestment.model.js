const connectDB = require("../db/conn");
const db = connectDB();

const CryptoInvestment = {
  create(data, callback) {
    const sql = `
      INSERT INTO cryptoInvestments (valor_investido, cripto, qtd_comprada, data_investimento, preco_now)
      VALUES (?, ?, ?, NOW(), ?)
    `;

    db.query(
      sql,
      [data.valor_investido, data.cripto, data.quantidade, data.preco_now],
      callback
    );
  },

  findAll(callback) {
    db.query(
      "SELECT * FROM cryptoInvestments ORDER BY data_investimento DESC",
      callback
    );
  },

  getTotalInvested(callback) {
    db.query(
      "SELECT SUM(valor_investido) AS total_investido FROM cryptoInvestments",
      callback
    );
  },
};

module.exports = CryptoInvestment;

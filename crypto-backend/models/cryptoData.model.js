const connectDB = require("../db/conn");
const db = connectDB();

const CryptoData = {
  create(data, callback) {
    const sql = `
      INSERT INTO cryptoData (nome, symbol, preco, variacao24h)
      VALUES (?, ?, ?, ?)
    `;
    db.query(
      sql,
      [data.nome, data.symbol, data.preco, data.variacao24h],
      callback
    );
  },

  getByCoin(coin, callback) {
    const sql = `
      SELECT *
      FROM cryptoData
      WHERE nome = ?
      ORDER BY data_registro DESC
      LIMIT 4
    `;

    db.query(sql, [coin], callback);
  },

  findAll(callback) {
    db.query(
      "SELECT * FROM cryptoData ORDER BY data_registro DESC LIMIT 4",
      callback
    );
  },

  delete(id, callback) {
    db.query("DELETE FROM cryptoData WHERE id = ?", [id], callback);
  },

  deleteOldest(limit, callback) {
    const sql = `
    DELETE FROM cryptoData
    ORDER BY data_registro ASC
    LIMIT ?
  `;
    db.query(sql, [limit], callback);
  },
};

module.exports = CryptoData;

const mysql = require("mysql2");
require("dotenv").config();

module.exports = function connectDB() {
  const connection = mysql.createConnection({
    host: process.env.DBHOST,
    user: process.env.DBUSER,
    password: process.env.DBPASSWORD,
    database: process.env.DBNAME,
  });

  connection.connect((err) => {
    if (err) throw err;
  });

  return connection;
};

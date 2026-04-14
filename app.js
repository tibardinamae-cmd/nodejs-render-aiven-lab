const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: "mysql-1330b9f5-tibar-project.g.aivencloud.com",
  user: "avnadmin",
  password: "<redacted>",
  database: "defaultdb",
  port: "18101"
});

app.get("/", (req, res) => {
  db.query("SELECT NOW()", (err, result) => {
    if (err) throw err;
    res.send("Database Connected Successfully: " + result[0]["NOW()"]);
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
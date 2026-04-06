import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root", // Sesuaikan user MySQL kamu
  password: "", // Sesuaikan password MySQL kamu
  database: "my-notes",
  connectionLimit: 10,
});

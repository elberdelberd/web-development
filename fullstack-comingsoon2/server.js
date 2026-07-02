// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

// Middleware agar Express bisa membaca data JSON dan form
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Menampilkan file frontend dari folder yang sama
// Contoh: index.html, style.css, script.js
app.use(express.static(__dirname));

// Route utama
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Contoh route API
app.get("/api/hello", (req, res) => {
  res.json({
    message: "Halo, server Express berhasil jalan!",
  });
});

// Contoh menerima data dari frontend
app.post("/api/data", (req, res) => {
  const dataDariFrontend = req.body;

  console.log("Data diterima:", dataDariFrontend);

  res.json({
    message: "Data berhasil diterima server",
    data: dataDariFrontend,
  });
});

// Menjalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
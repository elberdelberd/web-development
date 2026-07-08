const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARE (PENTING)
// ==========================================
// Membaca data berformat JSON dari body request
app.use(express.json()); 
// Membaca data dari form HTML (URL-encoded)
app.use(express.urlencoded({ extended: true })); 

// ==========================================
// ROUTES / ENDPOINTS
// ==========================================

// Route Utama (Home)
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Server Express berhasil berjalan!',
        status: 'Active'
    });
});

// Contoh Route dengan Parameter (Contoh: /api/users/123)
app.get('/api/users/:id', (req, res) => {
    const userId = req.params.id;
    res.status(200).json({
        message: `Mengambil data user dengan ID: ${userId}`
    });
});

// Contoh Route POST untuk mengirim data
app.post('/api/users', (req, res) => {
    const dataBaru = req.body;
    res.status(201).json({
        message: 'Data berhasil ditambahkan',
        data: dataBaru
    });
});

// Handling Route Not Found (404)
app.use((req, res) => {
    res.status(404).json({
        error: 'Route tidak ditemukan!'
    });
});

// ==========================================
// MENJALANKAN SERVER
// ==========================================
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
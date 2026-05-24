const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger.json');

const ilanRoutes = require('./routes/ilanRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Frontend dosyalarını servis ediyoruz
app.use(express.static(path.join(__dirname, '../public')));

// API Rotaları bağlantısı
app.use('/api/auth', authRoutes);
app.use('/api/ilanlar', ilanRoutes);

// Swagger API Dokümantasyonu
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Global Hata Yakalayıcı Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Sunucu taraflı bir sistem hatası oluştu." });
});

if (require.main === module) {
    app.listen(3000, () => console.log('Sunucu http://localhost:3000 adresinde çalışıyor'));
}

module.exports = app;